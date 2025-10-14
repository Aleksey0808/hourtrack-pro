
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
  Image,
  ActivityIndicator
} from 'react-native';
// import * as Updates from "expo-updates";
import * as Progress from 'react-native-progress';

const PreviewScreen = ({ navigation }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 1) {
          clearInterval(interval); 
          return 1;
        }
        return prev + 0.1; 
      });
    }, 550);

    return () => clearInterval(interval); 
  }, []);
  
  // async function updatetext() {
  //   const res = await Updates.checkForUpdateAsync();
  //   if (res.isAvailable) {
  //     await Updates.fetchUpdateAsync();
  //     await Updates.reloadAsync();
  //   }
  // }

  // useEffect(() => {
  //   updatetext();
  // }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('Welcome');
    }, 6000);

    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ImageBackground
      source={require('../../assets/loading.png')}
      style={styles.backgroundImg}
    >
      <View style={styles.progressContainer}>
        <Progress.Bar
          progress={progress} 
          width={140} 
          height={10}
          color="#28e147ff" 
          unfilledColor="#000" 
          borderWidth={1} 
          borderColor='#fff'
          borderRadius={10} 
          animated={true} 
        />
      </View>
      </ImageBackground>
  );
};

const styles = StyleSheet.create({
  backgroundImg: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  progressContainer: {
    alignItems: 'center',
    marginBottom: 80, 
    marginRight: 20,
  },
});

export default PreviewScreen;
