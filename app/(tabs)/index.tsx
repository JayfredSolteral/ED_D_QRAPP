import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';

export default function Index() {
  return (
    <View style={styles.container}>

      <View style={styles.logo}>
        <Text style={styles.logoText}>IS</Text>
      </View>

      <Text style={styles.title}>
        Welcome to Student
      </Text>

      <Text style={styles.subtitle}>
        QR Attendance System
      </Text>

      <Text style={styles.description}>
        Scan QR codes to record student attendance quickly and securely.
      </Text>


      <View style={styles.card}>

        <Text style={styles.cardTitle}>
          Quick Access
        </Text>

        <Text style={styles.item}>
          📷 Scan Attendance QR
        </Text>

        <Text style={styles.item}>
          📅 Attendance History
        </Text>

        <Text style={styles.item}>
          👤 Student Profile
        </Text>

      </View>


      <Link href="/scan" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>
            Scan Now
          </Text>
        </Pressable>
      </Link>


    </View>
  );
}


const styles = StyleSheet.create({

container:{
  flex:1,
  backgroundColor:'#0F172A',
  justifyContent:'center',
  alignItems:'center',
  padding:20,
},


logo:{
  width:100,
  height:100,
  borderRadius:50,
  backgroundColor:'#2563EB',
  justifyContent:'center',
  alignItems:'center',
  marginBottom:20,
},


logoText:{
  color:'#fff',
  fontSize:40,
  fontWeight:'bold',
},


title:{
  color:'#fff',
  fontSize:30,
  fontWeight:'bold',
},


subtitle:{
  color:'#60A5FA',
  fontSize:18,
  marginTop:5,
},


description:{
  color:'#CBD5E1',
  textAlign:'center',
  marginVertical:20,
  lineHeight:22,
},


card:{
  width:'100%',
  backgroundColor:'#1E293B',
  padding:20,
  borderRadius:15,
},


cardTitle:{
  color:'#fff',
  fontSize:20,
  fontWeight:'bold',
  marginBottom:10,
},


item:{
  color:'#E2E8F0',
  marginVertical:5,
  fontSize:16,
},


button:{
  backgroundColor:'#2563EB',
  padding:15,
  width:'100%',
  borderRadius:12,
  marginTop:20,
  alignItems:'center',
},


buttonText:{
  color:'#fff',
  fontSize:17,
  fontWeight:'bold',
}

});