import { Image } from 'expo-image';
import { useState } from 'react';
import { Alert, Modal, SafeAreaView, ScrollView, StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

interface Experiment {
  id: string;
  name: string;
  points: number;
  time: string;
  status: 'success' | 'failed';
}

interface CustomExperiment {
  id: string;
  name: string;
  completed: boolean;
}

export default function HomeScreen() {
  const [scientistName, setScientistName] = useState('');
  const [researchPoints, setResearchPoints] = useState(1250);
  const [experiments, setExperiments] = useState<Experiment[]>([
    { id: '#492-AX', name: 'Hydrogen Fusion B', points: 150, time: '2h ago', status: 'success' },
    { id: '#100-KL', name: 'Neural Network Sync', points: 0, time: '5h ago', status: 'failed' },
    { id: '#221-OP', name: 'Catalyst Synthesis', points: 320, time: 'Yesterday', status: 'success' },
  ]);
  const [stability] = useState('98.4');
  const [temperature] = useState('2.4');
  const [uptime] = useState('14:02:55');
  
  const [inputValue, setInputValue] = useState('');
  const [counter, setCounter] = useState(0);
  const [newExperiment, setNewExperiment] = useState('');
  const [customExperiments, setCustomExperiments] = useState<CustomExperiment[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [discoveryResult, setDiscoveryResult] = useState({ name: '', points: 0 });

  const handleRunExperiment = () => {
    if (!scientistName.trim()) {
      Alert.alert('Error', 'Please enter scientist name first!');
      return;
    }
    
    const discoveries = ['New Element!', 'Energy Source!', 'Chemical Reaction!'];
    const randomDiscovery = discoveries[Math.floor(Math.random() * discoveries.length)];
    const pointsEarned = Math.floor(Math.random() * 300) + 50;
    
    setDiscoveryResult({
      name: randomDiscovery,
      points: pointsEarned
    });
    setModalVisible(true);
  };

  const handleContinue = () => {
    const newExp: Experiment = {
      id: `#${Math.floor(Math.random() * 900) + 100}-${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}`,
      name: discoveryResult.name,
      points: discoveryResult.points,
      time: 'Just now',
      status: 'success'
    };
    setExperiments([newExp, ...experiments.slice(0, 4)]);
    setResearchPoints(researchPoints + discoveryResult.points);
    setModalVisible(false);
  };

  const handleReset = () => {
    setInputValue('');
    setScientistName('');
  };

  const handleIncrement = () => {
    setCounter(counter + 1);
  };

  const handleDecrement = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  const handleAddExperiment = () => {
    if (newExperiment.trim()) {
      const newExp: CustomExperiment = {
        id: Date.now().toString(),
        name: newExperiment,
        completed: false
      };
      setCustomExperiments([...customExperiments, newExp]);
      setNewExperiment('');
    }
  };

  const toggleExperimentCompletion = (id: string) => {
    setCustomExperiments(customExperiments.map(exp => 
      exp.id === id ? { ...exp, completed: !exp.completed } : exp
    ));
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        
        {/* Welcome Header - Positioned Lower */}
        <View style={styles.welcomeContainer}>
          <ThemedText style={styles.welcomeText}>🔬 Welcome to the Research Lab</ThemedText>
          <View style={styles.welcomeUnderline} />
        </View>
        
        <View style={styles.headerContainer}>
          <View style={styles.profileSection}>
            <Image
              source={{ uri: 'https://scontent.fcgy2-3.fna.fbcdn.net/v/t39.30808-6/485388808_2134040973720950_3636284874430648991_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=7b2446&_nc_eui2=AeEJOuIh3_byZ2tyByWSM9olPgeszXeIB5I-B6zNd4gHkoGDY8wPsLRU0uu9Df74n8yfK_U6VaWMy67UhZQsSe9g&_nc_ohc=Jjj8rlW50nwQ7kNvwHRO8tH&_nc_oc=Adlj1n7PQhzYJm_HMNn_3WcUefc12f5DJ-N8QOuqxInKhgOiW-2WEScEZHYoapmc1x0&_nc_zt=23&_nc_ht=scontent.fcgy2-3.fna&_nc_gid=_y34AOQKtpycWruX1KiYpQ&_nc_ss=8&oh=00_AfyBCjHHkmJIIMqMRdlBl12a1dRprQ_rcaqGwwKS7ipDPA&oe=69B0825E' }}
              style={styles.profileImage}
              contentFit="cover"
            />
            <ThemedText style={styles.doctorName}>Dr. Researcher</ThemedText>
          </View>
          <View style={styles.rpContainer}>
            <ThemedText style={styles.rpText}>{researchPoints} RP</ThemedText>
          </View>
        </View>

        <ThemedView style={[styles.glassCard, styles.mainCard]}>
          <ThemedText style={styles.labTitle}>VIRTUAL RESEARCH LAB</ThemedText>
          <ThemedText style={styles.cardTitle}>Ready to synthesize new compounds?</ThemedText>
          <ThemedText style={styles.cardSubtitle}>High-energy collider is online and stabilized for molecular bonding.</ThemedText>
          
          <View style={styles.statsRow}>
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>STABILITY</ThemedText>
              <ThemedText style={styles.statValue}>{stability}%</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>TEMP</ThemedText>
              <ThemedText style={styles.statValue}>{temperature} K</ThemedText>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <ThemedText style={styles.statLabel}>UPTIME</ThemedText>
              <ThemedText style={styles.statValue}>{uptime}</ThemedText>
            </View>
          </View>
        </ThemedView>

        <ThemedView style={[styles.glassCard, styles.scientistCard]}>
          <ThemedText style={styles.sectionTitle}>SCIENTIST IDENTIFICATION</ThemedText>
          
          <TextInput
            style={styles.input}
            placeholder="Enter Scientist Name..."
            placeholderTextColor="#64748B"
            value={scientistName}
            onChangeText={(text) => {
              setScientistName(text);
              setInputValue(text);
            }}
          />
          
          <View style={styles.buttonRow}>
            <TouchableOpacity style={styles.runButton} onPress={handleRunExperiment}>
              <ThemedText style={styles.runButtonText}>RUN EXPERIMENT</ThemedText>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
              <ThemedText style={styles.resetButtonText}>RESET</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>

        <ThemedView style={[styles.glassCard, styles.counterCard]}>
          <View style={styles.counterHeader}>
            <ThemedText style={styles.counterTitle}>Research Counter</ThemedText>
            <View style={styles.counterValueContainer}>
              <ThemedText style={styles.counterValue}>{counter}</ThemedText>
            </View>
          </View>
          <View style={styles.counterControls}>
            <TouchableOpacity style={styles.counterButton} onPress={handleDecrement}>
              <ThemedText style={styles.counterButtonText}>−</ThemedText>
            </TouchableOpacity>
            <TouchableOpacity style={styles.counterButton} onPress={handleIncrement}>
              <ThemedText style={styles.counterButtonText}>+</ThemedText>
            </TouchableOpacity>
          </View>
        </ThemedView>

        <ThemedView style={[styles.glassCard, styles.experimentsCard]}>
          <View style={styles.experimentsHeader}>
            <ThemedText style={styles.sectionTitle}>RECENT EXPERIMENTS</ThemedText>
            <TouchableOpacity>
              <ThemedText style={styles.viewLogs}>[VIEW LOGS]</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.experimentsList}>
            {experiments.map((exp, index) => (
              <View key={index} style={styles.experimentItem}>
                <View style={styles.experimentLeft}>
                  <ThemedText style={styles.experimentName}>{exp.name}</ThemedText>
                  <View style={styles.experimentMeta}>
                    <ThemedText style={styles.experimentId}>{exp.id}</ThemedText>
                    <ThemedText style={styles.experimentTime}>{exp.time}</ThemedText>
                  </View>
                </View>
                {exp.status === 'success' ? (
                  <ThemedText style={styles.experimentPoints}>+{exp.points} RP</ThemedText>
                ) : (
                  <ThemedText style={styles.experimentFailed}>FAILED</ThemedText>
                )}
              </View>
            ))}
          </View>
        </ThemedView>

        <ThemedView style={[styles.glassCard, styles.customCard]}>
          <ThemedText style={styles.sectionTitle}>CUSTOM EXPERIMENTS</ThemedText>
          
          <View style={styles.addContainer}>
            <TextInput
              style={styles.customInput}
              placeholder="New experiment..."
              placeholderTextColor="#64748B"
              value={newExperiment}
              onChangeText={setNewExperiment}
            />
            <TouchableOpacity style={styles.addButton} onPress={handleAddExperiment}>
              <ThemedText style={styles.addButtonText}>ADD</ThemedText>
            </TouchableOpacity>
          </View>

          <View style={styles.customList}>
            {customExperiments.map((item) => (
              <TouchableOpacity 
                key={item.id} 
                style={styles.customItem}
                onPress={() => toggleExperimentCompletion(item.id)}
              >
                <View style={styles.customItemLeft}>
                  <View style={[styles.checkbox, item.completed && styles.checkboxChecked]}>
                    {item.completed && <ThemedText style={styles.checkmark}>✓</ThemedText>}
                  </View>
                  <ThemedText style={[
                    styles.customItemText,
                    item.completed && styles.customItemTextCompleted
                  ]}>
                    {item.name}
                  </ThemedText>
                </View>
                {item.completed && (
                  <View style={styles.completedBadge}>
                    <ThemedText style={styles.completedBadgeText}>DONE</ThemedText>
                  </View>
                )}
              </TouchableOpacity>
            ))}
            {customExperiments.length === 0 && (
              <ThemedText style={styles.emptyText}>No custom experiments yet. Add one above!</ThemedText>
            )}
          </View>
        </ThemedView>
      </ScrollView>

      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Image
                source={{ uri: 'https://cdn-icons-png.flaticon.com/512/8661/8661299.png' }}
                style={styles.modalIcon}
              />
              <ThemedText style={styles.modalTitle}>EXPERIMENT COMPLETE</ThemedText>
            </View>

            <View style={styles.modalBody}>
              <ThemedText style={styles.modalScientistName}>
                Scientist {scientistName}
              </ThemedText>
              
              <View style={styles.discoveryContainer}>
                <ThemedText style={styles.discoveryLabel}>🔬 DISCOVERY</ThemedText>
                <ThemedText style={styles.discoveryName}>{discoveryResult.name}</ThemedText>
              </View>

              <View style={styles.pointsContainer}>
                <ThemedText style={styles.pointsLabel}>RP EARNED</ThemedText>
                <ThemedText style={styles.pointsValue}>+{discoveryResult.points} RP</ThemedText>
              </View>

              <View style={styles.particlesContainer}>
                {[...Array(6)].map((_, i) => (
                  <View key={i} style={[styles.particle, { transform: [{ rotate: `${i * 60}deg` }] }]} />
                ))}
              </View>
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.modalButton}
                onPress={handleContinue}
              >
                <ThemedText style={styles.modalButtonText}>CONTINUE</ThemedText>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  welcomeContainer: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 12,
  },
  welcomeText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#38BDF8',
    textShadowColor: 'rgba(56, 189, 248, 0.3)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
    letterSpacing: 0.5,
  },
  welcomeUnderline: {
    width: 60,
    height: 2,
    backgroundColor: '#38BDF8',
    marginTop: 6,
    borderRadius: 1,
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 4,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  profileImage: {
    width: 60,
    height: 60,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#38BDF8',
  },
  doctorName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F8FAFC',
  },
  rpContainer: {
    backgroundColor: 'rgba(56, 189, 248, 0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  rpText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#38BDF8',
  },
  glassCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(56, 189, 248, 0.2)',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  mainCard: {
    marginBottom: 16,
  },
  labTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#38BDF8',
    marginBottom: 8,
    letterSpacing: 0.8,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 6,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    marginBottom: 16,
    lineHeight: 18,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 14,
    padding: 10,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    height: 24,
    backgroundColor: '#334155',
  },
  statLabel: {
    fontSize: 9,
    color: '#64748B',
    marginBottom: 2,
    letterSpacing: 0.5,
  },
  statValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#38BDF8',
  },
  scientistCard: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#38BDF8',
    marginBottom: 12,
    letterSpacing: 0.8,
  },
  input: {
    backgroundColor: '#0F172A',
    borderRadius: 14,
    padding: 14,
    color: '#F8FAFC',
    fontSize: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#334155',
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
  },
  runButton: {
    flex: 2,
    backgroundColor: '#38BDF8',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  runButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 0.5,
  },
  resetButton: {
    flex: 1,
    backgroundColor: '#334155',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#475569',
  },
  resetButtonText: {
    color: '#F8FAFC',
    fontWeight: '600',
    fontSize: 14,
  },
  counterCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  counterHeader: {
    flex: 1,
  },
  counterTitle: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 4,
  },
  counterValueContainer: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 10,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  counterValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#38BDF8',
  },
  counterControls: {
    flexDirection: 'row',
    gap: 8,
  },
  counterButton: {
    backgroundColor: '#334155',
    width: 38,
    height: 38,
    borderRadius: 19,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#38BDF8',
  },
  counterButtonText: {
    color: '#38BDF8',
    fontSize: 20,
    fontWeight: 'bold',
  },
  experimentsCard: {
    marginBottom: 16,
  },
  experimentsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  viewLogs: {
    color: '#38BDF8',
    fontSize: 11,
  },
  experimentsList: {
    gap: 8,
  },
  experimentItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 10,
  },
  experimentLeft: {
    flex: 1,
  },
  experimentName: {
    color: '#F8FAFC',
    fontSize: 13,
    fontWeight: '500',
    marginBottom: 3,
  },
  experimentMeta: {
    flexDirection: 'row',
    gap: 10,
  },
  experimentId: {
    color: '#64748B',
    fontSize: 10,
  },
  experimentTime: {
    color: '#64748B',
    fontSize: 10,
  },
  experimentPoints: {
    color: '#4ADE80',
    fontSize: 13,
    fontWeight: 'bold',
  },
  experimentFailed: {
    color: '#F87171',
    fontSize: 13,
    fontWeight: 'bold',
  },
  customCard: {
    marginBottom: 20,
  },
  addContainer: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 14,
  },
  customInput: {
    flex: 1,
    backgroundColor: '#0F172A',
    borderRadius: 10,
    padding: 10,
    color: '#F8FAFC',
    fontSize: 13,
    borderWidth: 1,
    borderColor: '#334155',
  },
  addButton: {
    backgroundColor: '#38BDF8',
    borderRadius: 10,
    paddingHorizontal: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 13,
  },
  customList: {
    gap: 8,
  },
  customItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 8,
    backgroundColor: '#0F172A',
    borderRadius: 8,
  },
  customItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#38BDF8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#38BDF8',
  },
  checkmark: {
    color: '#0F172A',
    fontSize: 12,
    fontWeight: 'bold',
  },
  customItemText: {
    color: '#F8FAFC',
    fontSize: 13,
    flex: 1,
  },
  customItemTextCompleted: {
    textDecorationLine: 'line-through',
    color: '#64748B',
  },
  completedBadge: {
    backgroundColor: '#10B981',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 6,
  },
  completedBadgeText: {
    color: '#F8FAFC',
    fontSize: 9,
    fontWeight: 'bold',
  },
  emptyText: {
    color: '#64748B',
    fontSize: 13,
    textAlign: 'center',
    paddingVertical: 14,
    fontStyle: 'italic',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#1E293B',
    borderRadius: 24,
    borderWidth: 1.5,
    borderColor: '#38BDF8',
    overflow: 'hidden',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 16,
  },
  modalHeader: {
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    padding: 16,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#38BDF8',
  },
  modalIcon: {
    width: 40,
    height: 40,
    marginBottom: 6,
    tintColor: '#38BDF8',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#38BDF8',
    letterSpacing: 0.8,
  },
  modalBody: {
    padding: 20,
    alignItems: 'center',
  },
  modalScientistName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 16,
  },
  discoveryContainer: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 14,
    marginBottom: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#38BDF8',
    width: '100%',
  },
  discoveryLabel: {
    fontSize: 11,
    color: '#64748B',
    marginBottom: 6,
    letterSpacing: 0.8,
  },
  discoveryName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#38BDF8',
    textShadowColor: 'rgba(56, 189, 248, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
  },
  pointsContainer: {
    backgroundColor: 'rgba(56, 189, 248, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    marginBottom: 16,
    alignItems: 'center',
  },
  pointsLabel: {
    fontSize: 11,
    color: '#94A3B8',
    marginBottom: 2,
  },
  pointsValue: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#4ADE80',
  },
  particlesContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  particle: {
    position: 'absolute',
    width: 3,
    height: 16,
    backgroundColor: '#38BDF8',
    borderRadius: 1.5,
    opacity: 0.2,
  },
  modalFooter: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#334155',
  },
  modalButton: {
    backgroundColor: '#38BDF8',
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    shadowColor: '#38BDF8',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 4,
  },
  modalButtonText: {
    color: '#0F172A',
    fontWeight: 'bold',
    fontSize: 14,
    letterSpacing: 0.8,
  },
});