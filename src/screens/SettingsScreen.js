import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView, ImageBackground, Image, Linking } from 'react-native';
import { useGame } from '../context/GameContext';
import { SafeAreaView } from 'react-native-safe-area-context';

const SettingsScreen = () => {
  const { settings, updateSettings } = useGame();
  const [rate, setRate] = useState(settings?.rate || 15);
  const [multiplier, setMultiplier] = useState(settings?.multiplier || 1.5);
  const [overtime, setOvertime] = useState(settings?.overtime || 40);
  const [type, setType] = useState(settings?.type || 'bi-weekly');

  const handleTermsPress = () => {
      Linking.openURL('https://finetra.digital/hourtrackpro-policy');
    };

  const handleTemplate = (newRate) => {
    setRate(newRate);
  };

  const handleSave = () => {
    updateSettings({ rate, multiplier, overtime, type });
  };

  const quickItem = [
    { name: 'Minimum Wage', value: 7.25 },
    { name: 'Retail Standard', value: 12 },
    { name: 'Skilled Worker', value: 18 },
    { name: 'Professional', value: 25 },
  ]

  return (
    <ImageBackground
          source={require('../../assets/background.png')}
          style={styles.background}
          resizeMode="cover"
        >
          
    <SafeAreaView style={styles.container}>
    <ScrollView contentContainerStyle={{paddingBottom: 40,}} showsVerticalScrollIndicator={false}>
      <Text style={styles.header}>Settings</Text>
      <Text style={styles.subheader}>Configure your work tracker</Text>

      <View style={styles.card}>
        <View style={styles.wrapper}>
          <Image source={require('../../assets/stat/money.png')} />
          <Text style={styles.cardTitle}>Wage Settings</Text>
        </View>
        <Text style={styles.label}>Quick Templates</Text>
        <View style={styles.row}>
          {quickItem.map((t) => (
            <TouchableOpacity
              key={t.name}
              style={[styles.templateButton, rate === t.value && styles.templateActive]}
              onPress={() => handleTemplate(t.value)}
            >
              <Text style={styles.templateText}>{`${t.name} ($${t.value}/h)`}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.inputsRow}>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Hourly Rate ($)</Text>
            <TextInput
              style={styles.input}
              value={String(rate)}
              onChangeText={(v) => setRate(v)}
              keyboardType="numeric"
            />
          </View>
          <View style={styles.inputWrapper}>
            <Text style={styles.label}>Overtime Multiplier</Text>
            <TextInput
              style={styles.input}
              value={String(multiplier)}
              onChangeText={(v) => setMultiplier(v)}
              keyboardType="numeric"
            />
          </View>
        </View>

        <View style={styles.inputWrapper}>
          <Text style={styles.label}>Daily Overtime Threshold (hours)</Text>
          <TextInput
            style={styles.input}
            value={String(overtime)}
            onChangeText={(v) => setOvertime(v)}
            keyboardType="numeric"
          />
        </View>

        <Text style={styles.note}>
          Hours worked beyond this threshold will be calculated at overtime rate.
        </Text>
      </View>

      <View style={styles.card}>
        <View style={styles.wrapper}>
          <Image source={require('../../assets/stat/time.png')} />
           <Text style={styles.cardTitle}>Pay Period</Text>
        </View>
       
        <Text style={styles.label}>Pay Period Type</Text>
        <TouchableOpacity
          style={styles.dropdown}
          onPress={() =>
            setType(type === 'bi-weekly' ? 'weekly' : 'bi-weekly')
          }
        >
          <Text style={styles.dropdownText}>
            {type === 'bi-weekly' ? 'Bi-weekly (Every 2 weeks)' : 'Weekly'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Rate Preview</Text>
        <View style={{flexDirection: 'row', width: '100%', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10,}}>
          <View>
          
          <Text style={styles.previewText}>
            Regular hours (0–{overtime}h): 
          </Text>
          <Text style={styles.previewText}>
            Overtime hours ({overtime}h+): 
          </Text>
          </View>
          <View>
          <Text style={styles.previewText}>
            ${Number(rate).toFixed(2)}/hour
          </Text>
          <Text style={styles.previewText}>
            ${(rate * multiplier).toFixed(2)}/hour
          </Text>
          </View>
          </View>
          <View style={{borderTopWidth: 1, borderTopColor: '#4d4d4dff', paddingVertical: 4,}}></View>
          <View style={{flexDirection: 'row', width: '100%', alignItems: 'center', justifyContent: 'space-between'}}>
          <View style={{ marginTop: 10, }}>
            <Text style={styles.previewText}>
              8-hour shift earnings: 
            </Text>
            <Text style={styles.previewText}>
              10-hour shift earnings: 
            </Text>
        </View>
        <View style={{ marginTop: 10 }}>
            <Text style={styles.previewText}>
              ${(rate * 8).toFixed(2)}
            </Text>
            <Text style={styles.previewText}>
              1\${(rate * 10).toFixed(2)}
            </Text>
        </View>
        </View>
      </View>

      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveText}>Save Settings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{marginBottom: 60 }} onPress={handleTermsPress}>
        <Text style={styles.privacy}>Privacy policy</Text>
      </TouchableOpacity>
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
    padding: 20,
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
  card: {
    backgroundColor: '#2f2f2fff',
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  wrapper: {
    flexDirection: 'row',
    alignItems: 'center', 
    gap: 10,
    marginBottom: 10 
  },
  cardTitle: { 
    color: '#fff', 
    fontSize: 18,
    //  marginBottom: 10 
    },
  label: { 
    color: '#aaa', 
    fontSize: 14, 
    marginBottom: 5 
  },
  row: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    gap: 10 
  },
  templateButton: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 10,
  },
  templateActive: { 
    backgroundColor: '#8B5CF6', 
    borderColor: '#8B5CF6' 
  },
  templateText: { 
    color: '#fff', 
    fontSize: 12 
  },
  inputsRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    gap: 10 
  },
  inputWrapper: { 
    flex: 1 
  },
  input: {
    backgroundColor: '#3e3d3dff',
    color: '#fff',
    padding: 10,
    borderRadius: 8,
  },
  note: { 
    color: '#888', 
    fontSize: 12, 
    marginTop: 8 
  },
  dropdown: {
    backgroundColor: '#3e3d3dff',
    borderRadius: 8,
    padding: 12,
    marginTop: 5,
  },
  dropdownText: { 
    color: '#fff' 
  },
  previewText: { 
    color: '#fff', 
    fontSize: 14, 
    marginBottom: 4 
  },
  saveButton: {
    backgroundColor: '#8B5CF6',
    borderRadius: 20,
    paddingVertical: 12,
    alignItems: 'center',
    marginBottom: 30,
  },
  saveText: { 
    color: '#fff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  privacy: { 
    color: '#676', 
    textAlign: 'center',
    },
});

export default SettingsScreen;
