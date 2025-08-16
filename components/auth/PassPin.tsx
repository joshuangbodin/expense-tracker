import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import PinDisplay from './PinDisplay'
import PinDial from './PinDial'



interface props{
    value : string
    setValue : () => void
}

const PassPin = () => {
    const [value , setValue] = useState("")
  return (
    <View>
        <View>
            <PinDisplay value='3336'/>
            <PinDial/>
        </View>
        


    </View>
  )
}

export default PassPin

const styles = StyleSheet.create({

})