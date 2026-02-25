import { View, Text } from 'react-native';


function itemDetailesScreen({route}) {
    const { model } = route.params;
   
    return (
        <View>
            <Text>{model.title}</Text>
        </View>
    );
}
export default itemDetailesScreen;