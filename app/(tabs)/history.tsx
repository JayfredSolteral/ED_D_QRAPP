import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function History() {

return (

<View style={styles.container}>

<Text style={styles.title}>
Attendance History
</Text>


<View style={styles.qrBox}>

<Text style={styles.qrIcon}>
▣
</Text>

<Text style={styles.scanText}>
Scan QR Code for Attendance
</Text>

</View>


<Pressable style={styles.scanButton}>
<Text style={styles.buttonText}>
Scan Attendance QR
</Text>
</Pressable>


<Text style={styles.historyTitle}>
Recent Attendance
</Text>


<View style={styles.historyItem}>

<Text style={styles.date}>
July 31, 2026
</Text>

<Text style={styles.status}>
✓ Present
</Text>

</View>


<View style={styles.historyItem}>

<Text style={styles.date}>
July 30, 2026
</Text>

<Text style={styles.status}>
✓ Present
</Text>

</View>


<View style={styles.historyItem}>

<Text style={styles.date}>
July 29, 2026
</Text>

<Text style={styles.statusAbsent}>
✕ Absent
</Text>

</View>


</View>

)

}


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#0F172A',
padding:20
},


title:{
color:'#fff',
fontSize:32,
fontWeight:'bold',
marginTop:40,
marginBottom:30,
textAlign:'center'
},


qrBox:{
height:220,
backgroundColor:'#1E293B',
borderRadius:20,
justifyContent:'center',
alignItems:'center',
marginBottom:20
},


qrIcon:{
fontSize:90,
color:'#fff'
},


scanText:{
color:'#fff',
fontSize:17,
fontWeight:'bold'
},


scanButton:{
backgroundColor:'#2563EB',
padding:18,
borderRadius:15,
marginBottom:30
},


buttonText:{
color:'#fff',
fontSize:18,
fontWeight:'bold',
textAlign:'center'
},


historyTitle:{
color:'#fff',
fontSize:22,
fontWeight:'bold',
marginBottom:15
},


historyItem:{
backgroundColor:'#1E293B',
padding:18,
borderRadius:15,
marginBottom:12,
flexDirection:'row',
justifyContent:'space-between'
},


date:{
color:'#fff',
fontSize:16
},


status:{
color:'#22C55E',
fontSize:16,
fontWeight:'bold'
},


statusAbsent:{
color:'#EF4444',
fontSize:16,
fontWeight:'bold'
}

});