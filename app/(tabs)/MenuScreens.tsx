// app/(tabs)/MenuScreens.tsx
import React from "react";
import { StyleSheet, View, VirtualizedList } from "react-native";
import { MenuItem, useMenu } from "../../src/context/MenuContext";
import MenuCard from "../components/MenuCard";

export default function MenuScreen() {
  const { menuItems, removeMenuItem } = useMenu();

  const handleRemove = React.useCallback(
    (id: string) => removeMenuItem(id),
    [removeMenuItem]
  );

  const getItem = (data: MenuItem[], index: number) => data[index];
  const getItemCount = (data: MenuItem[]) => data.length;

  return (
    <View style={styles.container}>
      <VirtualizedList
        data={menuItems}
        renderItem={({ item }) => <MenuCard item={item} onRemove={handleRemove} />}
        keyExtractor={(item) => item.id}
        getItem={getItem}
        getItemCount={getItemCount}
        initialNumToRender={5}
        windowSize={5}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 12,
    backgroundColor: "#F5F5F5",
  },
});

