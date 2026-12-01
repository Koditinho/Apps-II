import { CameraView, useCameraPermissions } from 'expo-camera';
import { Button, Linking, Text, View } from 'react-native';

function ComPermissao({ children }) {
  const [permission, requestPermission] = useCameraPermissions();

  if (!permission) return null;
  if (permission.granted) return children;

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Precisamos da câmera para ler o QR Code.</Text>
      {permission.canAskAgain ? (
        <Button title="Permitir" onPress={requestPermission} />
      ) : (
        <Button title="Abrir ajustes" onPress={() => Linking.openSettings()} />
      )}
    </View>
  );
}

export default function App() {
  return (
    <ComPermissao>
      <CameraView style={{ flex: 1 }} />
    </ComPermissao>
  );
}