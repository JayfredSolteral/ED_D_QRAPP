import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';


export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#2563EB',
        tabBarInactiveTintColor: '#94A3B8',
        tabBarStyle:{
          backgroundColor:'#0F172A',
          borderTopColor:'#1E293B'
        },
        headerShown:false
      }}
    >


      <Tabs.Screen
        name="index"
        options={{
          title:'Home',
          tabBarIcon:({color, focused})=>(
            <Ionicons
              name={focused ? 'home-sharp':'home-outline'}
              color={color}
              size={24}
            />
          )
        }}
      />


      <Tabs.Screen
        name="scan"
        options={{
          title:'Scan',
          tabBarIcon:({color, focused})=>(
            <Ionicons
              name={focused ? 'qr-code':'qr-code-outline'}
              color={color}
              size={24}
            />
          )
        }}
      />


      <Tabs.Screen
        name="history"
        options={{
          title:'History',
          tabBarIcon:({color, focused})=>(
            <Ionicons
              name={focused ? 'calendar':'calendar-outline'}
              color={color}
              size={24}
            />
          )
        }}
      />


      <Tabs.Screen
        name="profile"
        options={{
          title:'Profile',
          tabBarIcon:({color, focused})=>(
            <Ionicons
              name={focused ? 'person-sharp':'person-outline'}
              color={color}
              size={24}
            />
          )
        }}
      />


    </Tabs>
  );
}