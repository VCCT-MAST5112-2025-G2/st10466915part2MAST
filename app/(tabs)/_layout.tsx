// app/(tabs)/_layout.tsx
import { Tabs } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { MenuProvider } from "../../src/context/MenuContext";

export default function TabLayout() {
  return (
    <MenuProvider>
      <Tabs
        screenOptions={{
          headerShown: true,
          tabBarActiveTintColor: "#FF6B35",
          tabBarStyle: { backgroundColor: "#FFFDF7" },
        }}
      >
        {/* Menu Tab */}
        <Tabs.Screen
          name="MenuScreens"
          options={{
            title: "Menu",
            tabBarIcon: () => <Text>🍽️</Text>,
          }}
        />

        {/* Home Tab */}
        <Tabs.Screen
          name="Home"
          options={{
            headerTitle: () => (
              <View style={styles.header}>
                <Image
                  source={require("../../assets/logochris.png")}
                  style={styles.logo}
                />
                <Text style={styles.title}>Christoffel’s Table</Text>
              </View>
            ),
            tabBarIcon: () => <Text>🏠</Text>,
          }}
        />

        {/* Add Dish Tab */}
        <Tabs.Screen
          name="Add"
          options={{ title: "Add Dish", tabBarIcon: () => <Text>➕</Text> }}
        />

        {/* Guest View Tab */}
        <Tabs.Screen
          name="Guest"
          options={{ title: "Guest View", tabBarIcon: () => <Text>👤</Text> }}
        />
      </Tabs>
    </MenuProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 30,
    height: 30,
    marginRight: 8,
    resizeMode: "contain",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B35",
  },
});




