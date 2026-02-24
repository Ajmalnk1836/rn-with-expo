
import { StyleSheet, Text, View ,Button} from 'react-native';
function    BoxContainerComponent({item}) {
    return (
       
                <View style={styles.boxContainer} > 
                <Text>{item.title}</Text>
                </View>
                
              
    );
}

export default BoxContainerComponent;


const styles = StyleSheet.create({
   subContainer: {
    // flexDirection: 'row',
    // justifyContent: 'space-between',
}
,
  boxContainer:{
   
    height: 200,
      width: "40%",
    backgroundColor: 'blue',
    margin:12,
  } 
});