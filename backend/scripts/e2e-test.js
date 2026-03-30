const baseUrl = "http://localhost:4000";

async function req(method, path, body, token) {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data;
  try {
    data = await response.json();
  } catch {
    data = await response.text();
  }

  return { status: response.status, data };
}

function logStep(title, result, expectedStatuses = []) {
  const ok =
    expectedStatuses.length === 0 || expectedStatuses.includes(result.status);
  console.log(`\n${ok ? "✅" : "❌"} ${title}`);
  console.log(`   status: ${result.status}`);
  console.log(`   data:`, result.data);
  if (expectedStatuses.length) {
    console.log(`   expected: ${expectedStatuses.join(" | ")}`);
  }
  return ok;
}

(async () => {
  const runId = Date.now();
  const clientEmail = `cliente${runId}@test.com`;
  const driverEmail = `driver${runId}@test.com`;

  let pass = 0;
  let fail = 0;

  const health = await req("GET", "/health");
  logStep("Health check", health, [200]) ? pass++ : fail++;

  const regClient = await req("POST", "/api/auth/register", {
    fullName: "Cliente QA",
    email: clientEmail,
    password: "123456",
    role: "CLIENTE",
  });
  logStep("Register CLIENTE", regClient, [201, 200]) ? pass++ : fail++;

  const regDriver = await req("POST", "/api/auth/register", {
    fullName: "Driver QA",
    email: driverEmail,
    password: "123456",
    role: "REPARTIDOR",
  });
  logStep("Register REPARTIDOR", regDriver, [201, 200]) ? pass++ : fail++;

  const loginClient = await req("POST", "/api/auth/login", {
    email: clientEmail,
    password: "123456",
  });
  logStep("Login CLIENTE", loginClient, [200]) ? pass++ : fail++;

  const loginDriver = await req("POST", "/api/auth/login", {
    email: driverEmail,
    password: "123456",
  });
  logStep("Login REPARTIDOR", loginDriver, [200]) ? pass++ : fail++;

  const clientToken = loginClient.data?.accessToken;
  const clientRefresh = loginClient.data?.refreshToken;
  const driverToken = loginDriver.data?.accessToken;

  const me = await req("GET", "/api/auth/me", null, clientToken);
  logStep("Auth ME", me, [200]) ? pass++ : fail++;

  const refresh = await req("POST", "/api/auth/refresh", {
    refreshToken: clientRefresh,
  });
  logStep("Refresh token", refresh, [200]) ? pass++ : fail++;

  const usersMe = await req("GET", "/api/users/me", null, clientToken);
  logStep("Users ME", usersMe, [200]) ? pass++ : fail++;

  const usersListCliente = await req("GET", "/api/users", null, clientToken);
  logStep("Users list as CLIENTE (forbidden)", usersListCliente, [403])
    ? pass++
    : fail++;

  const createOrder = await req(
    "POST",
    "/api/orders",
    {
      title: "Compra QA",
      pickupAddress: "Punto A",
      deliveryAddress: "Punto B",
      estimatedPrice: 20.5,
    },
    clientToken
  );
  logStep("Create order as CLIENTE", createOrder, [201, 200]) ? pass++ : fail++;

  const orderId = createOrder.data?.order?.id;

  const listOrdersDriver = await req("GET", "/api/orders", null, driverToken);
  logStep("List orders as REPARTIDOR", listOrdersDriver, [200]) ? pass++ : fail++;

  const assignOrder = await req(
    "PATCH",
    `/api/orders/${orderId}/assign`,
    null,
    driverToken
  );
  logStep("Assign order as REPARTIDOR", assignOrder, [200]) ? pass++ : fail++;

  const statusInProgress = await req(
    "PATCH",
    `/api/orders/${orderId}/status`,
    { status: "IN_PROGRESS" },
    driverToken
  );
  logStep("Update status IN_PROGRESS", statusInProgress, [200]) ? pass++ : fail++;

  const statusDelivered = await req(
    "PATCH",
    `/api/orders/${orderId}/status`,
    { status: "DELIVERED" },
    driverToken
  );
  logStep("Update status DELIVERED", statusDelivered, [200]) ? pass++ : fail++;

  const badLogin = await req("POST", "/api/auth/login", {
    email: clientEmail,
    password: "badpassword",
  });
  logStep("Edge: login bad password", badLogin, [401]) ? pass++ : fail++;

  const noTokenCreate = await req("POST", "/api/orders", {
    title: "Sin token",
    pickupAddress: "A",
    deliveryAddress: "B",
  });
  logStep("Edge: create order without token", noTokenCreate, [401])
    ? pass++
    : fail++;

  const invalidStatus = await req(
    "PATCH",
    `/api/orders/${orderId}/status`,
    { status: "INVALID_STATUS" },
    driverToken
  );
  logStep("Edge: invalid status", invalidStatus, [400]) ? pass++ : fail++;

  const alreadyAssigned = await req(
    "PATCH",
    `/api/orders/${orderId}/assign`,
    null,
    driverToken
  );
  logStep("Edge: assign already assigned order", alreadyAssigned, [409])
    ? pass++
    : fail++;

  console.log("\n==============================");
  console.log(`RESULTADO FINAL: ${pass} passed | ${fail} failed`);
  console.log("==============================\n");

  if (fail > 0) process.exit(1);
})().catch((err) => {
  console.error("❌ Error ejecutando e2e test:", err);
  process.exit(1);
});
