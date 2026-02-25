
import { StyleSheet, Text, View ,Pressable} from 'react-native';
import { useNavigation } from '@react-navigation/native';

function  BoxContainerComponent({item}) {
const navigation = useNavigation();
   
    return (
        <Pressable 
        onPress={() => {
          console.log("Item pressed:", item.title);
navigation.navigate('Details', { model:item });
        }}
        style={styles.subContainer} >  
      <View >
      <Text style={styles.textStyle}>{item.title}</Text>
      </View>
    </Pressable>
    );
}

export default BoxContainerComponent;


const styles = StyleSheet.create({
   subContainer: {
    flex: 1,
     height: 200,
      width: "40%",
    backgroundColor: 'blue',
    margin:12,
    // flexDirection: 'row',
    // justifyContent: 'space-between',
}
,
  boxContainer:{
   
    height: 200,
      width: "40%",
    backgroundColor: 'blue',
    margin:12,
  } ,
  textStyle:{
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 80,
  }
});