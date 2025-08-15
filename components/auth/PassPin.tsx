import { StyleSheet, Text, View } from 'react-native'
import React, { useState } from 'react'
import PinDisplay from './PinDisplay'

const keypad_numbers = [1,2,3,4,5,6,7,8,9,0]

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
        </View>


    </View>
  )
}

export default PassPin

const styles = StyleSheet.create({

})