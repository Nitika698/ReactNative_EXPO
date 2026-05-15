import React from 'react';
import { View, Text,FlatList } from 'react-native';



const Practise = () => {
  return (
    <View>

      <FlatList data={[1,2,3,4,5,6,7,8,8,9,9,5,7,7,7,10,11,12,13,14,15]} 
      numColumns={3}
      renderItem ={()=>{
        return(

          <View
          
          style={{
            width: 100,
            height: 100,
            backgroundColor: 'red',
            margin: 10,
          }}
        />

        )
      }}/>
      
        
      
    </View>
  );
};

export default Practise;