import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View ,Button, FlatList} from 'react-native';

import { useState } from 'react';

import { SafeAreaView ,SafeAreaProvider} from 'react-native-safe-area-context';

import BoxContainerComponent from './componets/boxContainerComponent';



const data = [
  { id: "1", title: "Item 1" },
  { id: "2", title: "Item 2" },
  { id: "3", title: "Item 3" },
  { id: "4", title: "Item 4" },
  { id: "5", title: "Item 5" },
  { id: "6", title: "Item 6" },
];
export default function App() {
  const [count, setCount] = useState(1)
  return (
      <View style={styles.container}>
        <FlatList
        data={data}
        numColumns={2}
        renderItem={(item)=> <BoxContainerComponent item={item.item} />}
        contentContainerStyle={styles.flatContainer}
        keyExtractor={(item)=> item.id}

       />

      </View>
      
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eeeeee',
   paddingTop:80,
   
  
  },
   flatContainer: {
    padding: 10,
  },
  
});
