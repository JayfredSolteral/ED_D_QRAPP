import { View, Text, StyleSheet, Pressable } from 'react-native';

export default function ScanScreen(){

return(
<View style={styles.container}>

<Text style={styles.title}>
Scan Attendance QR
</Text>


<View style={styles.scannerBox}>

<Text style={styles.cameraIcon}>
📷
</Text>

<Text style={styles.instruction}>
Place the QR code inside the box
</Text>

</View>


<Pressable style={styles.scanButton}>

<Text style={styles.buttonText}>
Start Scanning
</Text>

</Pressable>


<View style={styles.infoCard}>

<Text style={styles.heading}>
Attendance Status
</Text>

<Text style={styles.text}>
Waiting for QR scan...
</Text>

</View>


</View>
)

}


const styles = StyleSheet.create({

container:{
flex:1,
backgroundColor:'#0F172A',
padding:20,
justifyContent:'center'
},


title:{
color:'#fff',
fontSize:32,
fontWeight:'bold',
textAlign:'center',
marginBottom:30
},


scannerBox:{
height:300,
width:'100%',
backgroundColor:'#1E293B',
borderRadius:20,
justifyContent:'center',
alignItems:'center',
borderWidth:2,
borderColor:'#60A5FA',
marginBottom:25
},


cameraIcon:{
fontSize:80,
marginBottom:15
},


instruction:{
color:'#E2E8F0',
fontSize:16,
textAlign:'center'
},


scanButton:{
backgroundColor:'#2563EB',
padding:18,
borderRadius:15,
marginBottom:20
},


buttonText:{
color:'#fff',
fontSize:18,
fontWeight:'bold',
textAlign:'center'
},


infoCard:{
backgroundColor:'#1E293B',
padding:20,
borderRadius:15
},


heading:{
color:'#60A5FA',
fontSize:20,
fontWeight:'bold',
marginBottom:10
},


text:{
color:'#E2E8F0',
fontSize:16
}

});