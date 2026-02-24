import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View ,Button} from 'react-native';

import { useState } from 'react';


export default function App() {
  const [count, setCount] = useState(1)
  return (
    <View style={styles.container}>
      <Text>You are entered {count} much time, great work</Text>
      <Button
  title="Learn More"
  color="#841584"
  accessibilityLabel="Learn more about this purple button"
  onPress={()=> setCount(count+1)}
/>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
