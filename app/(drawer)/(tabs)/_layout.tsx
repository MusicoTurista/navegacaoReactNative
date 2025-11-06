import { Tabs } from 'expo-router';

import { MaterialIcons } from '@expo/vector-icons';
import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="index" options={{
            title: 'Tecnologia',
            tabBarIcon: ({ color, size }) => (<MaterialIcons name="computer" size={size} color={color} />)
        }} />
      <Tabs.Screen name="sports" options={{
            title: 'Esportes',
            tabBarIcon: ({ color, size }) => (<FontAwesome name="soccer-ball-o" size={size} color={color} />)
        }} />
    </Tabs>
  );
}