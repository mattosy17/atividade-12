import React from 'react';
import { Tabs } from 'expo-router';
import { FontAwesome } from '@expo/vector-icons'; // Biblioteca de ícones

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: '#3498db' }}>
      <Tabs.Screen
        name="cartaDaSorte"
        options={{
          title: 'Carta da Sorte',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="star" color={color} />,
        }}
      />
      <Tabs.Screen
        name="geradorDeCores"
        options={{
          title: 'Gerador de Cores',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="paint-brush" color={color} />,
        }}
      />
      <Tabs.Screen
        name="listaDeCompras"
        options={{
          title: 'Lista de Compras',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="list" color={color} />,
        }}
      />
      <Tabs.Screen
        name="adivinheONumero"
        options={{
          title: 'Adivinhe o Número',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="gamepad" color={color} />,
        }}
      />
      <Tabs.Screen
        name="geradorDeSenha"
        options={{
          title: 'Gerador de Senha',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="key" color={color} />,
        }}
      />
    </Tabs>
  );
}