import { useEffect } from 'react';
import { Button, Text, View } from 'react-native';
import * as Notifications from 'expo-notifications';
import { router } from 'expo-router';

function useNotificacoes() {
  useEffect(() => {
    const recebida = Notifications.addNotificationReceivedListener((n) =>
      console.log('Chegou:', n.request.content.title)
    );
    const tocada = Notifications.addNotificationResponseReceivedListener((resposta) => {
      const { url } = resposta.notification.request.content.data;
      if (url) router.push(url);
    });
    return () => {
      recebida.remove();
      tocada.remove();
    };
  }, []);
}

export default function App() {
  useNotificacoes();

  async function disparar() {
    await Notifications.requestPermissionsAsync();
    await Notifications.scheduleNotificationAsync({
      content: { title: 'Pedido enviado', body: 'Toque aqui', data: { url: '/pedidos/42' } },
      trigger: null,
    });
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Ouvindo notificações</Text>
      <Button title="Disparar teste" onPress={disparar} />
    </View>
  );
}