import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

export default function Header({text}) {
  return (
    <View style={styles.header}>
      <Text style={styles.headerTeks}>{text}</Text>
    </View>
  );
}


const styles = StyleSheet.create({
    header: {
        flexDirection: 'row',
        justifyContent: 'center',
        padding: 15,
        marginTop: 20
        },
    headerTeks: {
        color: '#5b0c28ff',      
        fontSize: 50,
        fontWeight: 'bold',
        letterSpacing: 5,
    }
});
