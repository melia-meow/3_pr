import { View, Text, Image, SafeAreaView, StyleSheet, Pressable } from 'react-native';
import Skills from './components/skills';
import Button from './components/button';
import Avatar from './components/avatar';
import Icon from './components/icon';
const App = () => {
 return (
 <SafeAreaView style={styles.container}>
 <View style={styles.card}>
 <Avatar/>
<Icon/>
 <View style={styles.textContainer}>
 <Text style={styles.name}>Мельникова Анна</Text>
 <Text style={styles.title}>Designer reader influencer</Text>
 <Text style={styles.bio}>
Прародителем текста-рыбы является известный "Lorem Ipsum" — латинский текст
 </Text>
 </View>

 <Skills/>
 <Button/>
 </View>

 </SafeAreaView>
 );
};
const styles = StyleSheet.create({
 container: {
 flex: 1,
 justifyContent: 'center',
 alignItems: 'center',
 backgroundColor: '#f0f0f0'
 },
 card: {
 backgroundColor: 'white',
 borderRadius: 16,
 padding: 20,
 alignItems: 'center',
 // Тень для iOS
 shadowColor: "#000",
 shadowOffset: { width: 0, height: 2 },
 shadowOpacity: 0.2,
 shadowRadius: 6,
 // Тень для Android
 elevation: 5,
 },
 name: {
 fontSize: 24,
 fontWeight: 'bold',
 marginBottom: 4
 },
 title: {
 fontSize: 16,
 color: '#636363',
 marginBottom: 8
 },
 bio: {
 fontSize: 14,
 color: '#888',
 textAlign: 'center'
 }
});
export default App;
