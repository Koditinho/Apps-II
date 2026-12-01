import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, Text, View } from 'react-native';
import * as Location from 'expo-location';

const POSICAO_PADRAO = { latitude: -10.9068, longitude: -43.1729 };

export default function Mapa() {
  const [posicao, setPosicao] = useState(null);

  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setPosicao(POSICAO_PADRAO);
        return;
      }
      const { coords } = await Location.getCurrentPositionAsync();
      setPosicao({ latitude: coords.latitude, longitude: coords.longitude });
    })();
  }, []);

  if (!posicao) return <ActivityIndicator />;


  const MapView = require('react-native-maps').default;
  const { Marker } = require('react-native-maps');

  return (
    <MapView
      style={{ flex: 1 }}
      showsUserLocation
      initialRegion={{ ...posicao, latitudeDelta: 0.01, longitudeDelta: 0.01 }}
    >
      <Marker coordinate={posicao} title="Você está aqui" />
    </MapView>
  );
}