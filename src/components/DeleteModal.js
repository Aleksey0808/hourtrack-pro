import React from 'react';
import { View, Text, Image, StyleSheet, TouchableWithoutFeedback, Modal } from 'react-native';
import { useGame } from '../context/GameContext';

const DeleteModal = ({ isVisible, onClose, date, id}) => {
  const { addShifts, deleteShifts, shifts } = useGame();
  // console.log('date', date)

  if (!isVisible) return null;

  return (
    <Modal animationType="fade" transparent={true} visible={isVisible} onRequestClose={onClose}>
    <View style={styles.container}>
      <View style={styles.content}>
        <Image source={require('../../assets/modal/image.png')} />
        <Text style={styles.title}>Delete Shift</Text>
        <Text style={styles.text}>
          Are you sure you want to delete the shift from {date}? 
          This action cannot be undone.
        </Text>
        <View style={styles.buttonWrapper}>
          <TouchableWithoutFeedback style={styles.close} onPress={onClose}>
            <Image source={require('../../assets/modal/cancel.png')} />
          </TouchableWithoutFeedback>
          <TouchableWithoutFeedback style={styles.close} onPress={() => {
            deleteShifts(id);
            onClose();
          }}>
            <Image source={require('../../assets/modal/delete.png')} />
          </TouchableWithoutFeedback>
        </View>
      </View>
    </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.67)',
    padding: 20,
  },
  content: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: "#292929ff",
    padding: 20,
    borderRadius: 22,
    gap: 20,
  },
  buttonWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  title: {
    color: '#fff',
    fontSize: 20,
  },
  text: {
    color: '#8f8f8fff',
    fontSize: 16,
    textAlign: 'center',
  },
});

export default DeleteModal;