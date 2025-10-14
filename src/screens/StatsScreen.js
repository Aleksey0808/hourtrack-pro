import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BarChart, LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import { useGame } from '../context/GameContext';

const screenWidth = Dimensions.get('window').width - 40;

const StatsScreen = () => {
  const { shifts, settings } = useGame();

  const totalHours = shifts.reduce((sum, s) => sum + parseFloat(s.hours || 0), 0);
  const totalEarnings = shifts.reduce((sum, s) => sum + parseFloat(s.change || 0), 0);
  const avgPerShift = shifts.length ? totalHours / shifts.length : 0;
  const overtime = totalHours > (settings?.overtime || 40) ? totalHours - settings.overtime : 0;

  const hoursData = shifts.map((s) => parseFloat(s.hours));
  const earningsData = shifts.map((s) => parseFloat(s.change));

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={{paddingBottom: 80,}} showsVerticalScrollIndicator={false}>
          <Text style={styles.header}>Statistics</Text>
          <Text style={styles.subheader}>Your work insights</Text>

          <View style={styles.statsGrid}>
            <View style={styles.card}>
              <View style={styles.wrapper}>
                <Image source={require('../../assets/stat/time.png')} />
                <Text style={styles.cardTitle}>Total Hours</Text>
              </View>
              
              <Text style={styles.cardValue}>{totalHours.toFixed(1)}</Text>
              <Text style={styles.cardSub}>Avg: {avgPerShift.toFixed(1)}h/shift</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.wrapper}>
                <Image source={require('../../assets/stat/money.png')} />
                <Text style={styles.cardTitle}>Earnings</Text>
              </View>
              <Text style={styles.cardValue}>${totalEarnings.toFixed(2)}</Text>
              <Text style={styles.cardSub}>+0.0%</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.wrapper}>
                <Image source={require('../../assets/stat/date.png')} />
                <Text style={styles.cardTitle}>Shifts</Text>
              </View>
              <Text style={styles.cardValue}>{shifts.length}</Text>
              <Text style={styles.cardSub}>Days worked</Text>
            </View>

            <View style={styles.card}>
              <View style={styles.wrapper}>
                <Image source={require('../../assets/stat/overtime.png')} />
                <Text style={styles.cardTitle}>Overtime</Text>
              </View>
              <Text style={styles.cardValue}>{overtime.toFixed(1)}</Text>
              <Text style={styles.cardSub}>Extra hours</Text>
            </View>
          </View>

          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Hours Worked</Text>
            <BarChart
              data={{
                labels: shifts.map((_, i) => `${i + 1}`),
                datasets: [{ data: hoursData.length ? hoursData : [0] }],
              }}
              width={screenWidth}
              height={180}
              chartConfig={{
                backgroundColor: '#3e3d3dff',
                backgroundGradientFrom: '#3e3d3dff',
                backgroundGradientTo: '#3e3d3dff',
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(138, 99, 255, ${opacity})`,
              }}
              style={{ borderRadius: 16 }}
              withInnerLines={false}
            />
          </View>

          <View style={styles.chartCard}>
            <Text style={styles.chartTitle}>Earnings Trend</Text>
            <LineChart
              data={{
                labels: shifts.map((_, i) => `${i + 1}`),
                datasets: [{ data: earningsData.length ? earningsData : [0] }],
              }}
              width={screenWidth}
              height={200}
              chartConfig={{
                backgroundColor: '#3e3d3dff',
                backgroundGradientFrom: '#3e3d3dff',
                backgroundGradientTo: '#3e3d3dff',
                decimalPlaces: 1,
                color: (opacity = 1) => `rgba(138, 99, 255, ${opacity})`,
              }}
              style={{ borderRadius: 16 }}
              bezier
            />
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { 
    flex: 1 
  },
  container: { 
    flex: 1, 
    padding: 20 

  },
  header: { 
    color: '#fff', 
    fontSize: 28, 
    fontWeight: 'bold' 

  },
  subheader: { 
    color: '#aaa', 
    marginBottom: 20 

  },
  periodSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
    marginBottom: 20,
  },
  periodButton: {
    borderWidth: 1,
    borderColor: '#555',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  periodActive: { 
    backgroundColor: '#3e3d3dff', 
    borderColor: '#8B5CF6' 

  },
  periodText: { 
    color: '#ccc', 
    fontSize: 14 

  },
  periodTextActive: { 
    color: '#fff', 
    fontWeight: '600' 

  },
  dateLabel: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    marginBottom: 20,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center', 
    gap: 10,
  },
  card: {
    width: '47%',
    backgroundColor: '#3e3d3dff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 15,
  },
  cardTitle: { 
    color: '#aaa', 
    fontSize: 14 

  },
  cardValue: { 
    color: '#fff', 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginTop: 5 
  },
  cardSub: { 
    color: '#888', 
    fontSize: 12, 
    marginTop: 2 
  },
  chartCard: {
    backgroundColor: '#3e3d3dff',
    borderRadius: 16,
    padding: 15,
    marginBottom: 20,
  },
  chartTitle: { 
    color: '#fff', 
    fontSize: 16, 
    marginBottom: 10 
  },
});

export default StatsScreen;
