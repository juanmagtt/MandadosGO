import React from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { COLORS } from '../theme/colors';
import Card from '../components/Card';
import { useStore } from '../state/store';

export default function HistoryScreen() {
  const { history } = useStore();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Historial</Text>
      <FlatList
        data={history}
        keyExtractor={(item) => item.id}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        renderItem={({ item }) => (
          <Card>
            <Text style={styles.itemTitle}>{item.service}</Text>
            <Text style={styles.itemSub}>De: {item.pickup}</Text>
            <Text style={styles.itemSub}>A: {item.dropoff}</Text>
            <Text style={styles.itemSub}>Estado: {item.status}</Text>
          </Card>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Aún no hay pedidos.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.surface, padding: 18 },
  title: { fontSize: 26, fontWeight: '900', color: COLORS.text, marginBottom: 12 },
  itemTitle: { fontWeight: '800', color: COLORS.text, fontSize: 16 },
  itemSub: { marginTop: 4, color: COLORS.muted, fontWeight: '600' },
  empty: { color: COLORS.muted, fontWeight: '600', marginTop: 20 },
});
