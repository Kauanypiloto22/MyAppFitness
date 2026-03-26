import { Tabs } from "expo-router";
import { red } from "react-native-reanimated/lib/typescript/Colors";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: "#f9c9e6"
        },
        headerTintColor: "#fff",
        headerTitleStyle: {
          fontWeight: "bold"
        }
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home"
        }}
      />
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explorar"
        }}
      />
   <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil"
        }}
      />
       <Tabs.Screen
        name="historico"
        options={{
          title: "Histórico"
        }}
      />
      </Tabs>
    
  );
}