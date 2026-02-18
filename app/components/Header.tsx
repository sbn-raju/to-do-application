import { View, Text, StyleSheet } from 'react-native'
import React from 'react'

const Header = () => {
  return (
    <View style={styles.headercontainer}>
      <Text style={styles.headerTitle}>Welcome 👋</Text>
    </View>
  )
}

export default Header



const styles = StyleSheet.create({
    headercontainer: {
        padding: 16,
    },
    headerTitle: {
        fontSize: 20,
        fontWeight: 600
    }
})