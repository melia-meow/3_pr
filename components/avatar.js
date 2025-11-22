import { View,Image, Text, StyleSheet } from 'react-native';
const Avatar = () => {
  return (
      <View>
      <Image
      style={styles.avatar}
      source={{ uri: 'https://img-webcalypt.ru/uploads/admin/images/meme-templates/gqlk0Iqky48JNIrs1aBx4E1R2kEsvrtz.jpg' }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  avatar: {
  width: 100,
  height: 100,
  borderRadius: 50,
  marginBottom: 16
  },
});
 export default Avatar;