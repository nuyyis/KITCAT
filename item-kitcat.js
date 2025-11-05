import React from 'react';
import { StyleSheet, View, Text } from 'react-native';


export default function ItemKitcat({children}) {
    return (
        <View style={styles.item}>
          {children}
        </View>
    );
}


const styles = StyleSheet.create({
  ItemKitcat:{
    flex: 2,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
    marginLeft: 20,
    marginRight: 20,
    flexWrap : 'wrap',
    justifyContent: 'space-evenly', // beri jarak rata    
  },
  
})