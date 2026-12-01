import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import ListScreen from './screens/ListScreen';
import DetailScreen from './screens/DetailScreen';
import SavedScreen from './screens/SavedScreen';

// İki gezgin (navigator) oluşturuyoruz:
const Stack = createNativeStackNavigator(); // ekranları üst üste açar (Detay için)
const Tab = createBottomTabNavigator(); // alttaki sekme çubuğu

// Uygulamanın renkleri (simgedeki lacivert ve altın sarısı)
const LACIVERT = '#1E3A5F';
const ALTIN = '#F2C14E';

// Üst başlık çubuğunun görünümü; iki gezginde de aynısını kullanıyoruz
const baslikStili = {
  headerStyle: { backgroundColor: LACIVERT }, // başlık arka planı lacivert
  headerTintColor: '#fff', // başlık yazısı ve geri oku beyaz
};

// Alt sekmeler: Liste ve Kaydedilenler
function Sekmeler() {
  return (
    <Tab.Navigator
      screenOptions={{
        ...baslikStili,
        tabBarActiveTintColor: LACIVERT, // seçili sekmenin yazı rengi
      }}
    >
      <Tab.Screen
        name="Liste"
        component={ListScreen}
        options={{
          title: 'Satranç Liderleri ♟️',
          tabBarLabel: 'Liste',
          // Sekme simgesi: seçiliyse tam, değilse soluk görünür
          tabBarIcon: ({ focused }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.4 }}>♟️</Text>,
        }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={SavedScreen}
        options={{
          tabBarIcon: ({ focused }) => <Text style={{ fontSize: 20, opacity: focused ? 1 : 0.4 }}>⭐</Text>,
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={baslikStili}>
        {/* Sekmeler, Stack'in ilk ekranı. Kendi başlıkları olduğu için Stack başlığını gizliyoruz. */}
        <Stack.Screen name="Sekmeler" component={Sekmeler} options={{ headerShown: false }} />
        {/* Detay, sekmelerin ÜSTÜNE açılır; geri tuşu otomatik gelir. */}
        <Stack.Screen name="Detay" component={DetailScreen} options={{ headerBackTitle: 'Geri' }} />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}
