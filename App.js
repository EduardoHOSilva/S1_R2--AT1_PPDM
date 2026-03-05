import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {
  return (
    <View style={styles.container}>

      <View style={[styles.box1]} />
      <View style={[styles.box2]} />
      <View style={[styles.box3]} />
    </View>
  );
};


const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',  
    justifyContent: 'space-evenly',  
    alignItems: 'center',  
    flex: 1,  
  },

  box1: {
    width: 80,  
    height: 80,
    backgroundColor: 'black',
    margin: 4 
  },

   box2: {
    width: 80,  
    height: 80,
    backgroundColor: 'red',
    margin: 4 
  },

   box3: {
    width: 80,  
    height: 80,
    backgroundColor: 'yellow',
    margin: 4 
  }
});


