import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  Image,
  ScrollView,
  FlatList
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';
import { parse, format, isWithinInterval, startOfWeek, startOfMonth, startOfYear } from 'date-fns';
import ShiftCard from '../components/ShiftCard';
import DeleteModal from '../components/DeleteModal';

const { width } = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const { addShifts, deleteShifts, shifts } = useGame();
  const [choice, setChoice] = useState('')
  const [visibleModal, setVisibleModal] = useState(false)
  const [currentId, setCurrentId] = useState(null)
  // console.log('currentId', currentId)

  // const today = new Date();
  // const start = startOfWeek(today, { weekStartsOn: 1 });
  // console.log('start', start)

  const totalHours = shifts.reduce((acc, item) => {

    return acc + parseFloat(item.hours);
  },0)

  const totalChange = shifts.reduce((acc, item) => {
    return acc + parseFloat(item.change);
  },0)

const getFormattedDate = () => {
  const date = new Date(); 
  return format(date, 'MMM dd yyyy'); 
};

const choiceItem = [
  {id: 1, name: 'Week', value: 'week'},
  {id: 2, name: 'Month', value: 'month'},
  {id: 3, name: 'Year', value: 'year'},
]

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <View style={styles.header}>
        <View style={styles.wrapper}>
          <Text style={styles.title}>Hi, Worker</Text>
          <Text style={styles.text}>{getFormattedDate()}</Text>
        </View>
      </View>
      <SafeAreaView style={styles.container}>
       <View style={styles.containerChoice}>
        <Text style={styles.text}>View your working hours</Text>
        {/* <View style={styles.wrapperChoice}>
          {choiceItem.map((item) => {
            return(
            <TouchableOpacity 
              style={[styles.choiceButton, {backgroundColor: item.value === choice && '#8B5CF6'}]}
              key={item.id}
              onPress={() => {
                setChoice(item.value)
              }}
            >
              <Text style={[styles.text, {color: '#fff'}]}>{item.name}</Text>
            </TouchableOpacity>
            )
          })}
        </View> */}
       </View>
       <View style={styles.cardContainer}>
          <Text style={[styles.titleCard, {marginTop: 20}]}>Monthly Summary</Text>
          <Text style={[styles.text, {color: '#fff'}]}>Monthly Summary</Text>
          <View style={styles.wrapper}>
            <View style={styles.itemCard}>
              <Image source={require('../../assets/home/hours.png')} />
              <View>
                <Text style={[styles.text, {}]}>Hours</Text>
                <Text style={[styles.text, {color: '#fff'}]}>{totalHours}</Text>
              </View>
            </View>
            <View style={styles.itemCard}>
              <Image source={require('../../assets/home/earnings.png')} />
              <View>
                <Text style={[styles.text, {}]}>Earnings</Text>
                <Text style={[styles.text, {color: '#fff'}]}>{totalChange}</Text>
              </View>
            </View>
          </View>
       </View>
       <View style={[styles.wrapper, {marginTop: 20, marginBottom: 20,}]}>
          <Text style={styles.titleCard}>Recent shifts</Text>
          <TouchableOpacity 
              onPress={() => {
                navigation.navigate('AddShift');
              }}
            >
              <Image source={require('../../assets/home/add.png')} />
            </TouchableOpacity>
       </View>
       {shifts.length === 0 ?
       <View style={styles.emptyWrapper}>
          <Image source={require('../../assets/home/emptyImage.png')} />
          <Text style={styles.titleCard}>No shifts recorded</Text>
          <Text style={styles.text}>Start tracking your work hours</Text>
          <TouchableOpacity 
              onPress={() => {
                navigation.navigate('AddShift');
              }}
            >
              <Image source={require('../../assets/home/emptyButton.png')} />
            </TouchableOpacity>
       </View>
       :
       <FlatList 
          data={shifts}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => <ShiftCard item={item} onDelete={() => {
            setCurrentId(item);
            setVisibleModal(true);
          }} />} 
          style={styles.shiftList} 
          contentContainerStyle={styles.shiftListContent}
          showsVerticalScrollIndicator={false}
       />
       }
       <DeleteModal 
          isVisible={visibleModal}
          onClose={() => setVisibleModal(false)}
          id={currentId?.id}
          date={currentId?.date}
       />
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    // justifyContent: 'center',
  },
  header: {
    marginTop: 60,
    marginBottom: -80,
    alignItems: 'center',
    padding: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%'
  },
  title: {
    fontSize: 30,
    color: '#fff'
  },
  text: {
    fontSize: 16,
    color: '#9CA3AF',
  },
  containerChoice: {
    width: '100%',
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    gap: 20,
  },
  wrapperChoice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
  },
  choiceButton: {
    borderColor: '#FFFFFF99',
    borderWidth: 1,
    borderRadius: 22,
    padding: 10,
  },
  cardContainer: {
    width: '100%',
    marginTop: 20,
    gap: 10,
    backgroundColor: '#A855F7',
    borderRadius: 22,
    padding: 10,
  },
  titleCard: {
    fontSize: 20,
    color: '#fff',
    textAlign: 'left',
  },
  itemCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    padding: 20,
    backgroundColor: '#2b2b2bff',
    borderRadius: 22,
    width: 150,
  },
  emptyWrapper: {
    width: '100%',
    alignItems: 'center',
    marginTop: 20,
    gap: 20,
    backgroundColor: '#3e3d3dff',
    padding: 20,
    borderRadius: 22,
  },
  shiftList: {
    flex: 1,
     width: '100%',
  },
  shiftListContent: {
    paddingBottom: 80,
  },
});

export default HomeScreen;