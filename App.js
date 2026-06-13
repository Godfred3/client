import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import 'react-native-get-random-values';
import sodium from 'libsodium-wrappers';
import io from 'socket.io-client';

export default function App() {
  useEffect(() => {
    async function test() {
      // Test crypto
      await sodium.ready;
      const key = sodium.crypto_secretbox_keygen();
      const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
      const cipher = sodium.crypto_secretbox_easy("hello", nonce, key);
      console.log("Encryption test:", cipher);

      // Test socket connection (replace with your computer's IP)
      const socket = io('http://192.168.43.109:3001'); // 👈 change this!
      socket.on('connect', () => {
        console.log('Socket connected');
        socket.emit('message', 'Hello from mobile');
      });
    }
    test();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>E2EE Chat – Check logs</Text>
    </View>
  );
}