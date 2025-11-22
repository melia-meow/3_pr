import { View, Text, StyleSheet } from 'react-native';
const Skills = () => {
  const skill = [ 'пипи', 'пупу', 'пепе']
  return (
    <View style={styles.skills}>
    {skill.map((skill, index) => 
    <Text key={index} style={styles.skill}>
      {skill}
      </Text>)}
    </View>
  );
};

const styles = StyleSheet.create({
    skill:{
    borderWidth: 1,
    borderColor:'#FEA253',
    color:'#FEA253',
    borderRadius:10,
    paddingHorizontal:8,
    paddingVertical:2,
  },
  skills:{
    marginTop:5,
    gap:10,
    flexDirection:'row'
  },
});
 export default Skills;