import React, { useState } from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert, ScrollView, Modal, TextInput } from 'react-native';
import { useAuth } from '@/context/AuthContext';
import { authService } from '@/services/authService';
import { Ionicons } from '@expo/vector-icons';
import {tripService} from '@/services/tripService'
import { useTheme } from '@/context/ThemeContext';

export default function SettingsScreen() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [modalVisible, setModalVisible] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const {isDarkMode, toggleTheme} = useTheme()
  const {unit, toggleUnit} = useTheme();

  const theme = {
    background: isDarkMode ? '#0f172a' : '#f8fafc',
    card: isDarkMode ? '#1e293b' : '#fff',
    text: isDarkMode ? '#f1f5f9' : '#1e293b',
    subText: isDarkMode ? '#94a3b8' : '#64748b',
    border: isDarkMode ? '#334155' : '#e2e8f0',
    icon: isDarkMode ? '#94a3b8' : '#444'
  };

  const handlePasswordReset = () => {
    if (!user?.email) return;

    Alert.alert(
      "Wachtwoord herstellen",
      `Wil je een e-mail ontvangen op ${user.email} om je wachtwoord te wijzigen?`,
      [
        { text: "Annuleren", style: "cancel" },
        {
          text: "Verstuur e-mail",
          onPress: async () => {
            try {
              await authService.resetPassword(user.email!);
              Alert.alert("Verzonden", "Check je inbox (en spam) voor de herstellink.");
            } catch (_error) {
              Alert.alert("Fout", "Er kon geen e-mail verzonden worden. Probeer het later opnieuw.");
            }
          }
        }
      ]
    );
  };

  const handleFeedback = async () => {
    if (!feedbackText.trim()) return;

    try {
      await tripService.addFeedback(user?.uid || 'anonymous', user?.email || 'Anoniem', feedbackText);
      Alert.alert("Bedankt!", "Je feedback is veilig ontvangen en opgeslagen.");
      setFeedbackText('');
      setModalVisible(false);
    } catch (_error) {
      Alert.alert("Fout", "Kon feedback niet verzenden. Probeer het later opnieuw.");
    }
  };

  return (
    <ScrollView style={[styles.container, {backgroundColor: theme.background}]}>
      <View style={[styles.header, {backgroundColor: theme.card}]}>
        <Ionicons name="person-circle" size={80} color="#3b82f6" />
        <Text style={[styles.emailText, {color: theme.text}]}>{user?.email}</Text>
      </View>

      <View style={[styles.section, {backgroundColor: theme.card, borderColor: theme.border}]}>
        <Text style={styles.sectionTitle}>Voorkeuren</Text>

        <View style={[styles.row, {borderBottomColor: theme.border}]}>
          <Ionicons name="notifications-outline" size={22} color={theme.icon} />
          <Text style={[styles.rowText, {color: theme.text}]}>Notificaties</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{false: '#767577', true: '#3b82f6'}}
          />
        </View>

        <View style={[styles.row, {borderBottomWidth: 0}]}>
          <Ionicons name="moon-outline" size={22} color={theme.icon} />
          <Text style={[styles.rowText, {color: theme.text}]}>Dark Mode</Text>
          <Switch value={isDarkMode} onValueChange={toggleTheme} trackColor={{false: '#767577', true: '#3b82f6'}} />
        </View>
      </View>

      <View style={[styles.section, {backgroundColor: theme.card, borderColor: theme.border}]}>
        <Text style={styles.sectionTitle}>Eenheden</Text>
        <TouchableOpacity style={[styles.row, {borderBottomWidth: 0}]} onPress={toggleUnit}>
          <Ionicons name="thermometer-outline" size={22} color={theme.icon} />
          <Text style={[styles.rowText, {color: theme.text}]}>Temperatuur weergave</Text>
          <Text style={{color: '#3b82f6', fontWeight: 'bold'}}>
            {unit === 'C' ? 'Celsius (°C)' : 'Fahrenheit (°F)'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={[styles.section, {backgroundColor: theme.card, borderColor: theme.border}]}>
        <Text style={styles.sectionTitle}>Account</Text>
        <TouchableOpacity style={[styles.row, {borderBottomWidth: 0}]} onPress={handlePasswordReset}>
          <Ionicons name="lock-closed-outline" size={22} color={theme.icon} />
          <Text style={[styles.rowText, {color: theme.text}]}>Wachtwoord wijzigen</Text>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>
      </View>

      <View style={[styles.section, {backgroundColor: theme.card, borderColor: theme.border}]}>
        <Text style={styles.sectionTitle}>Support</Text>
        <TouchableOpacity style={[styles.row, {borderBottomWidth: 0}]} onPress={() => setModalVisible(true)}>
          <Ionicons name="chatbubble-ellipses-outline" size={22} color={theme.icon} />
          <Text style={[styles.rowText, {color: theme.text}]}>Feedback geven</Text>
          <Ionicons name="chevron-forward" size={18} color="#ccc" />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.logoutButton} onPress={() => authService.logout()}>
        <Text style={styles.logoutText}>Uitloggen</Text>
      </TouchableOpacity>
      <Text style={styles.versionText}>Versie 1.0.0</Text>

      <Modal visible={modalVisible} transparent={true} animationType="slide">
        <View style={styles.modalCentered}>
          <View style={[styles.modalView, {backgroundColor: theme.card}]}>
            <Text style={[styles.modalTitle, {color: theme.text}]}>Wat kunnen we verbeteren?</Text>
            <TextInput
              style={[
                styles.feedbackInput,
                {borderColor: theme.border, color: theme.text, backgroundColor: isDarkMode ? theme.background : '#fff'},
              ]}
              multiline
              placeholderTextColor={theme.subText}
              placeholder="Type hier je feedback..."
              value={feedbackText}
              onChangeText={setFeedbackText}
            />

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => {
                  setModalVisible(false)
                  setFeedbackText('')
                }}>
                <Text style={styles.cancelBtnText}>Annuleren</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.sendBtn} onPress={handleFeedback}>
                <Text style={styles.sendBtnText}>Verzenden</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  container: {flex: 1, backgroundColor: '#f8fafc'},
  header: {alignItems: 'center', padding: 30, backgroundColor: '#fff', marginBottom: 20},
  emailText: {fontSize: 18, fontWeight: 'bold', color: '#1e293b', marginTop: 10},
  section: {
    backgroundColor: '#fff',
    marginBottom: 20,
    paddingHorizontal: 15,
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#e2e8f0',
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#64748b',
    marginTop: 15,
    marginBottom: 5,
    textTransform: 'uppercase',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  rowText: {flex: 1, fontSize: 16, color: '#1e293b', marginLeft: 10},
  logoutButton: {margin: 20, backgroundColor: '#fee2e2', padding: 15, borderRadius: 10, alignItems: 'center'},
  logoutText: {color: '#ef4444', fontWeight: 'bold', fontSize: 16},
  versionText: {textAlign: 'center', color: '#94a3b8', fontSize: 12, marginBottom: 30},
  modalCentered: {flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)'},
  modalView: {width: '85%', backgroundColor: 'white', borderRadius: 20, padding: 20, shadowColor: '#000', elevation: 5},
  modalTitle: {fontSize: 18, fontWeight: 'bold', marginBottom: 15},
  feedbackInput: {
    height: 100,
    borderColor: '#e2e8f0',
    borderWidth: 1,
    borderRadius: 10,
    padding: 10,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  modalButtons: {flexDirection: 'row', justifyContent: 'flex-end', alignItems: 'center'},
  cancelBtn: {marginRight: 20, padding: 10},
  cancelBtnText: {color: '#64748b', fontWeight: '600', fontSize: 16},
  sendBtn: {backgroundColor: '#3b82f6', paddingHorizontal: 20, paddingVertical: 10, borderRadius: 8, elevation: 2},
  sendBtnText: {color: 'white', fontWeight: 'bold', fontSize: 16},
})