import Ionicons from '@expo/vector-icons/Ionicons';
import {StyleSheet,Pressable } from 'react-native';
const Icon = () => {
  return (
  <Pressable style={styles.boxBack}>
  <Ionicons name="arrow-back-circle-outline" size={24} color="#FEA253" />
 </Pressable>
  );
};

const styles = StyleSheet.create({
  boxBack:{
    top:'10%',
    left:'5%',
    position:'absolute',
  },
});
 export default Icon;