import { View, Text, StyleSheet } from 'react-native';

export default function Profile(){

return(

<View style={styles.container}>


<View style={styles.avatar}>
<Text style={styles.avatarText}>
JS
</Text>
</View>


<Text style={styles.name}>
Jayfred Solteral
</Text>

<Text style={styles.role}>
Student
</Text>


<View style={styles.card}>

<Text style={styles.item}>
🎓 BS Information Technology
</Text>

<Text style={styles.item}>
🆔 Student ID: 2023-00123
</Text>

<Text style={styles.item}>
📧 solteraljayfred@email.com
</Text>

<Text style={styles.item}>
📱 09679840077
</Text>

<Text style={styles.item}>
🏫 College of Computing Studies
</Text>

</View>


<View style={styles.attendanceCard}>

<Text style={styles.attendanceTitle}>
Attendance Summary
</Text>


<Text style={styles.attendanceItem}>
✅ Present: 25 days
</Text>

<Text style={styles.attendanceItem}>
❌ Absent: 2 days
</Text>

<Text style={styles.attendanceItem}>
📊 Attendance Rate: 92%
</Text>

</View>


</View>

)

}


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#0F172A',
alignItems:'center',
justifyContent:'center',
padding:20
},


avatar:{
width:110,
height:110,
borderRadius:55,
backgroundColor:'#2563EB',
alignItems:'center',
justifyContent:'center'
},


avatarText:{
color:'#fff',
fontSize:40,
fontWeight:'bold'
},


name:{
color:'#fff',
fontSize:26,
fontWeight:'bold',
marginTop:15
},


role:{
color:'#94A3B8',
marginBottom:20
},


card:{
width:'100%',
backgroundColor:'#1E293B',
padding:20,
borderRadius:15,
marginBottom:15
},


item:{
color:'#fff',
fontSize:16,
marginBottom:12
},


attendanceCard:{
width:'100%',
backgroundColor:'#1E293B',
padding:20,
borderRadius:15
},


attendanceTitle:{
color:'#60A5FA',
fontSize:20,
fontWeight:'bold',
marginBottom:12
},


attendanceItem:{
color:'#E2E8F0',
fontSize:16,
marginBottom:8
}

});