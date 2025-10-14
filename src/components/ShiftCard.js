import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import { format, parse } from 'date-fns';
import { useGame } from '../context/GameContext';

const ShiftCard = ({ item, onDelete }) => {
  const { addShifts, deleteShifts, shifts } = useGame();

  const parsedDate = parse(item.date, "dd.MM.yyyy", new Date());
  const formattedDate = format(parsedDate, "MMM dd yyyy");

  return (
    <View style={styles.container}> 
      
      <View style={styles.wrapper}>
        <Image source={require('../../assets/home/time.png')} />
        <View style={{gap: 4,}}>
          <Text style={styles.title}>{formattedDate}</Text>
          <Text style={styles.title}>{item.start} - {item.end}</Text>
          <Text style={styles.title}>{item.hours} hours</Text>
        </View>
      </View>
      <View style={{alignItems: 'flex-end', gap: 10}}>
        <Text style={styles.title}>{item.change}</Text>
        <TouchableOpacity 
          onPress={() => {
            // deleteShifts(item.id)
            onDelete()
          }}
        >
          <Image source={require('../../assets/home/delete.png')} />
        </TouchableOpacity>
      </View>
    </View>
   
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    backgroundColor: '#3e3d3dff',
    marginVertical: 4,
    borderRadius: 22,
  },
  wrapper: {
    flexDirection: 'row',
    // alignItems: 'center',
    gap: 20,
  },
  title: {
    fontSize: 16,
    color: '#fff'
  },
  text: {
    fontSize: 14,
    color: '#9CA3AF',
  },
});

export default ShiftCard;
