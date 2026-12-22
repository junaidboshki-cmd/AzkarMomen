
import React, {useState} from 'react';
import {View,Text,TextInput,ScrollView,Pressable,StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';

const initial = [
'أستغفر الله',
'سبحان الله',
'الحمد لله',
'الله أكبر',
'لا إله إلا الله',
'اللهم صل على محمد',
'الصلاة الإبراهيمية'
];

export default function App(){
 const [azkar,setAzkar]=useState(initial);
 const [selected,setSelected]=useState(initial[0]);
 const [custom,setCustom]=useState('');
 const [count,setCount]=useState(0);
 const [game,setGame]=useState(false);
 const [level,setLevel]=useState(0);

 const add=()=>{
  if(custom.trim()){
   setAzkar([...azkar,custom.trim()]);
   setSelected(custom.trim());
   setCustom('');
  }
 };

 return (
  <View style={s.main}>
   <StatusBar style="light"/>
   <Text style={s.title}>☾ اذکار مؤمن</Text>
   {!game ? <>
    <Text style={s.heading}>ذکر امروز</Text>
    <Text style={s.arabic}>{selected}</Text>
    <Text style={s.count}>{count}</Text>
    <Pressable style={s.button} onPress={()=>setCount(count+1)}>
     <Text style={s.white}>ذکر گفتم +۱</Text>
    </Pressable>
    <Text style={s.heading}>انتخاب ذکر</Text>
    <ScrollView style={{maxHeight:190}}>
     {azkar.map((z,i)=><Pressable key={i}
      style={s.item} onPress={()=>setSelected(z)}>
      <Text style={s.white}>{z}</Text>
     </Pressable>)}
    </ScrollView>
    <TextInput style={s.input} value={custom}
     onChangeText={setCustom} placeholder="ذکر دلخواه خود را بنویس"
     placeholderTextColor="#aaa"/>
    <Pressable style={s.button} onPress={add}>
     <Text style={s.white}>افزودن ذکر دلخواه</Text>
    </Pressable>
    <Pressable style={s.play} onPress={()=>setGame(true)}>
     <Text style={s.white}>شروع بازی سه‌بعدی</Text>
    </Pressable>
   </>:<>
    <Text style={s.heading}>مرحله {level+1}</Text>
    <View style={s.world}>
     <Text style={{fontSize:65}}>🌊 🪨 🌴</Text>
     <Text style={s.arabic}>{selected}</Text>
     <Text style={s.count}>{count}</Text>
    </View>
    <Pressable style={s.button} onPress={()=>{
     setCount(count+1);
     setLevel(level+1);
    }}>
     <Text style={s.white}>پرش و گفتن ذکر</Text>
    </Pressable>
    <Pressable style={s.button} onPress={()=>setLevel(0)}>
     <Text style={s.white}>بازی مجدد رایگان</Text>
    </Pressable>
    <Pressable style={s.button} onPress={()=>setGame(false)}>
     <Text style={s.white}>بازگشت به اذکار</Text>
    </Pressable>
   </>}
  </View>
 );
}

const s=StyleSheet.create({
 main:{flex:1,backgroundColor:'#09251e',padding:20,paddingTop:55},
 title:{fontSize:30,color:'#f4d58d',textAlign:'center',fontWeight:'bold'},
 heading:{color:'#f4d58d',fontSize:21,textAlign:'center',margin:18},
 arabic:{color:'white',fontSize:27,textAlign:'center',margin:12},
 count:{color:'#f4d058',fontSize:43,textAlign:'center'},
 white:{color:'white',fontSize:18,textAlign:'center'},
 button:{backgroundColor:'#276b54',padding:14,borderRadius:14,margin:7},
 item:{backgroundColor:'#17483a',padding:12,borderRadius:10,margin:4},
 input:{backgroundColor:'#173d32',padding:13,color:'white',borderRadius:12,textAlign:'right',marginTop:10},
 play:{backgroundColor:'#92702e',padding:17,borderRadius:15,marginTop:15},
 world:{flex:1,justifyContent:'center',alignItems:'center'}
});
