import { Drawer } from 'expo-router/drawer';

import FontAwesome from '@expo/vector-icons/FontAwesome';

export default function DrawerLayout() {
  return (
    <Drawer
      screenOptions={{
        headerShown: true,
        drawerType: 'front',         // Pode ser 'front', 'back', 'slide', 'permanent'
        drawerHideStatusBarOnOpen: false,
        
        // Aparência do menu
        // drawerStyle: { width: 280, backgroundColor: '#0b1220' },
        // drawerActiveTintColor: '#0ea5e9',
        // drawerInactiveTintColor: '#cbd5e1',
        // drawerActiveBackgroundColor: 'rgba(14,165,233,0.15)',
        // drawerLabelStyle: { fontSize: 16, fontWeight: '600' },
        // drawerItemStyle: { borderRadius: 12, marginHorizontal: 8, marginVertical: 4 },

      }}
    >
      <Drawer.Screen
        name="(tabs)"
        options={{
          title: 'Notícias',
          drawerIcon: ({ color, size }) => (<FontAwesome name="newspaper-o" size={size+4} color={color} />)
        }}
      />
      <Drawer.Screen
        name="about"
        options={{
          title: 'Sobre',
          drawerIcon: ({ color, size }) => (<FontAwesome name="info-circle" size={size+4} color={color} />)
        }}
      />
    </Drawer>
  );
}