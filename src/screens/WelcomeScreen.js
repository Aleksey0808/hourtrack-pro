import React, { useState } from 'react';
import {
  View,
  Text,
  ImageBackground,
  TouchableOpacity,
  StyleSheet,
  Image,
  Dimensions,
  ScrollView
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const WelcomeScreen = ({ navigation }) => {
  const [step, setStep] = useState(0);

  const stepsData = [
    {
      title: 'Track your shifts with ease',
      text: 'Log your work hours quickly with our intuitive interface. Set start times, end times, and breaks with just a few taps.',
      image: require('../../assets/welcome/image1.png')
    },
    {
      title: 'Automatic wage calculation',
      text: 'Never calculate your earnings manually again. Set your hourly rate and overtime multiplier, and we`ll do the math for you.',
      image: require('../../assets/welcome/image2.png')
    }
  ]

  const handleNext = () => {
    if (step < stepsData.length - 1) {
      setStep((prev) => prev + 1);
    } else {
      navigation.navigate('Home');
    }
  };

  return (
      <ImageBackground
          source={require('../../assets/welcome/background.png')}
          style={styles.backgroundImg}
        >
        <ScrollView style={{flex: 1}}>
        
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            {step === 0 &&
            <View style={{gap: 10,}}>
              <Text style={[styles.text, {fontSize: 14}]}>Welcome to</Text>
              <Text style={styles.title}>WorkTracker</Text>
            </View>
            }
          </View>
      
          <Image style={{marginTop: 40,}} source={stepsData[step].image} />
          <Text style={styles.title}>   
            {stepsData[step].title}
          </Text>
          <Text style={styles.text}>   
            {stepsData[step].text}
          </Text>
            {step === 0 ?
            <View style={styles.indicator}>
              <Image source={require('../../assets/welcome/line.png')} />
              <Image source={require('../../assets/welcome/dot.png')} />
            </View>
              :
                <View style={styles.indicator}>
                  <Image source={require('../../assets/welcome/dot.png')} />
                  <Image source={require('../../assets/welcome/line.png')} />
                </View>
              }
        </SafeAreaView>
        </ScrollView>
          <View style={styles.wraperButton}>
            <TouchableOpacity style={styles.nextButton} onPress={() => {
                  navigation.navigate('Home');
                }}>
                  <Text style={[styles.textButton, {color: '#6A7282', marginBottom: 20,}]}>Skip</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.nextButton} onPress={() => {
               handleNext();
            }}>
              {step === 0 ?
                <Image source={require('../../assets/welcome/next.png')} />
              :
                <Image source={require('../../assets/welcome/start.png')} />
              }
            </TouchableOpacity>
          </View>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20,
    gap: 20,
  },
  header: {
    position: 'absolute',
    top: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 30,
    color: '#fff',
    fontWeight: 900,
    textAlign: 'center',
  },
  text: { 
    fontSize: 24, 
    color: '#8a8a8aff', 
    textAlign: 'center', 
    fontWeight: 600,
  },
  indicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 20,
    marginTop: 40,
  },
  wraperButton: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    padding: 40,
  },
  nextButton: {
  
  },
  textButton: {
    fontSize: 16,
  },
});

export default WelcomeScreen;