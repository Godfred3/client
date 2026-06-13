// ⚠️ MUST be the very first thing – before any imports
if (typeof global.WebAssembly === 'undefined') {
  // Hermes doesn't have WebAssembly. We define it as undefined so
  // libsodium-wrappers sees `typeof WebAssembly === 'undefined'`
  // and falls back to the pure JS implementation.
  global.WebAssembly = undefined;
}

// Now import everything
import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import 'react-native-get-random-values'; // needed for crypto.getRandomValues
import sodium from 'libsodium-wrappers';
import io from 'socket.io-client';

export default function App() {
  useEffect(() => {
    async function test() {
      try {
        // Test crypto
        await sodium.ready;
        const key = sodium.crypto_secretbox_keygen();
        const nonce = sodium.randombytes_buf(sodium.crypto_secretbox_NONCEBYTES);
        const cipher = sodium.crypto_secretbox_easy("hello", nonce, key);
        console.log("Encryption works:", cipher);
      } catch (e) {
        console.error("Crypto error:", e);
      }

      // Test socket connection (replace with your computer's IP)
      const socket = io('http://192.168.1.100:3001'); // 👈 change this to your IP!
      socket.on('connect', () => {
        console.log('Socket connected');
        socket.emit('message', 'Hello from mobile');
      });
      return () => socket.disconnect();
    }

    test();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>E2EE Chat – Check logs</Text>
    </View>
  );
}