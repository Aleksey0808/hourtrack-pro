import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ImageBackground,
  StyleSheet,
  Dimensions,
  ScrollView,
  TextInput,
  Image
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useGame } from '../context/GameContext';

const { width } = Dimensions.get('window');

const AddShiftScreen = ({ navigation }) => {
  const { addShifts, settings, addSettings, updateSettings } = useGame();

  const [choice, setChoice] = useState('');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [breakDuration, setBreakDuration] = useState('');
  const [notes, setNotes] = useState('');

  const calculateHours = () => {
    if (!startTime || !endTime) return 0;
    const [startH, startM] = startTime.split(':').map(Number);
    const [endH, endM] = endTime.split(':').map(Number);
    const diff = (endH + endM / 60) - (startH + startM / 60) - (breakDuration ? breakDuration / 60 : 0);
    return diff > 0 ? diff.toFixed(2) : 0;
  };

  const hourlyRate = settings?.rate || 15;
  // console.log('hourlyRate', hourlyRate)

  const earnings = (calculateHours() * hourlyRate).toFixed(2); 

  const handleSave = () => {
    if (!date || !startTime || !endTime) {
      alert('Please fill all required fields');
      return;
    }

    addShifts({
      date,
      start: startTime,
      end: endTime,
      break: breakDuration || 0,
      notes,
      hours: calculateHours(),
      rete: earnings,
    });

    navigation.goBack();
  };

  const quickeItem = [
    { name: "Morning Shift", value: "morning", start: '08:00', end: '16:00' },
    { name: "Day Shift", value: "day", start: '09:00', end: '17:00' },
    { name: "Evening Shift", value: "evening", start: '16:00', end: '23:00' },
  ]

  return (
    <ImageBackground
      source={require('../../assets/background.png')}
      style={styles.background}
      resizeMode="cover"
    >
      
      <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false}>
          <View style={{flexDirection: 'row', gap: 20,}}>
            <TouchableOpacity style={styles.back} onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/add/back.png')} />
            </TouchableOpacity>
          <View>
            <Text style={styles.screenTitle}>Add Shift</Text>
            <Text style={styles.subtitle}>Log your working hours</Text>
          </View>
          </View>
          <Text style={styles.sectionTitle}>Quick Templates</Text>
          <View style={styles.templates}>
            {quickeItem.map((item) => (
              <TouchableOpacity
                key={item.value}
                style={[
                  styles.templateBtn,
                  choice === item.value && styles.templateBtnActive,
                ]}
                onPress={() => {
                  setChoice(item.value);
                  setStartTime(item.start);
                  setEndTime(item.end);
                }}
              >
                <Text
                  style={[
                    styles.templateText,
                    choice === item.value && styles.templateTextActive,
                  ]}
                >
                  {item.name}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Date *</Text>
            <TextInput
              style={styles.input}
              placeholder="DD.MM.YYYY 📅"
              placeholderTextColor="#777"
              value={date}
              onChangeText={setDate}
            />

            <View style={styles.row}>
              <View style={[styles.inputWrapper, { marginRight: 10 }]}>
                <TextInput
                  style={styles.input}
                  placeholder="🕓 (08:00)"
                  placeholderTextColor="#777"
                  value={startTime}
                  onChangeText={setStartTime}
                />
              </View>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="🕓 (16:00)"
                  placeholderTextColor="#777"
                  value={endTime}
                  onChangeText={setEndTime}
                />
              </View>
            </View>

            <Text style={styles.label}>Break Duration (minutes)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 30"
              placeholderTextColor="#777"
              keyboardType="numeric"
              value={breakDuration}
              onChangeText={setBreakDuration}
            />

            <Text style={styles.label}>Notes</Text>
            <TextInput
              style={[styles.input, { height: 80, textAlignVertical: 'top' }]}
              placeholder="Optional notes about this shift..."
              placeholderTextColor="#777"
              value={notes}
              multiline
              onChangeText={setNotes}
            />
          </View>

          <View style={styles.summary}>
            <Text style={styles.summaryTitle}>Shift Summary</Text>
            <View style={styles.wrapperSummary}>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 10,}}>
                <Image source={require('../../assets/add/hours.png')} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Hours Worked</Text>
                <Text style={styles.summaryValue}>{calculateHours()}</Text>
              </View>
              </View>
              <View style={{flexDirection: 'row', alignItems: 'center', gap: 10,}}>
                <Image source={require('../../assets/add/earnings.png')} />
              <View style={styles.summaryRow}>
                <Text style={styles.summaryText}>Earnings</Text>
                <Text style={[styles.summaryValue, { color: "#9AE600" }]}>${earnings}</Text>
              </View>
              </View>
            </View>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Image source={require('../../assets/add/cancel.png')} />
            </TouchableOpacity>

            <TouchableOpacity onPress={handleSave}>
              <Image source={require('../../assets/add/save.png')} />
            </TouchableOpacity>
          </View>
        </ScrollView>
      </SafeAreaView>
    </ImageBackground>
  );
};

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
    flex: 1,
    padding: 20,
  },
  back: {

  },
  screenTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#9CA3AF',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  templates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  templateBtn: {
    flex: 1,
    backgroundColor: '#3e3d3dff',
    borderRadius: 22,
    paddingVertical: 10,
    marginHorizontal: 4,
    alignItems: 'center',
  },
  templateBtnActive: { 
    backgroundColor: '#A020F0' 
  },
  templateText: { 
    color: '#9CA3AF', 
    fontWeight: '600' 
  },
  templateTextActive: { 
    color: '#fff' 
  },
  form: { 
    marginBottom: 24 
  },
  label: {
    color: '#fff',
    marginBottom: 6,
    fontWeight: '500',
  },
  inputWrapper: { flex: 1 },
  input: {
    backgroundColor: '#3e3d3dff',
    borderRadius: 22,
    padding: 12,
    marginBottom: 14,
    color: '#fff',
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between' 
  },
  summary: {
    backgroundColor: '#3e3d3dff',
    borderRadius: 22,
    padding: 16,
    marginBottom: 30,
  },
  wrapperSummary: {
    flexDirection: 'row', 
    alignItems: 'center', 
    width: '100%', 
    justifyContent: 'space-between',
  },  
  summaryTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },
  summaryRow: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  summaryText: { 
    color: '#9CA3AF' 
  },
  summaryValue: { 
    color: '#fff', 
    fontWeight: '600' 
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
 
});

export default AddShiftScreen;
