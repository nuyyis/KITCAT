import React from 'react';
import {
  Modal,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { AntDesign } from '@expo/vector-icons';

export default function ModalRas({ visible, cat, onClose }) {
  if (!cat) return null;

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.modalBox}>
          <Image source={cat.gambar} style={styles.image} />
          <Text style={styles.nama}>{cat.nama}</Text>

          {/* ❤️ Rating hati */}
          <View style={styles.rating}>
            {[...Array(5)].map((_, i) => (
              <AntDesign
                key={i}
                name={i < cat.rating ? 'heart' : 'hearto'}
                size={22}
                color="#ff4b9a"
                style={styles.heartIcon}
              />
            ))}
          </View>

          <Text style={styles.deskripsi}>{cat.deskripsi}</Text>

          <TouchableOpacity style={styles.tombolTutup} onPress={onClose}>
            <Text style={styles.teksTutup}>Tutup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalBox: {
    width: 320,
    backgroundColor: '#fff',
    borderRadius: 25,
    alignItems: 'center',
    padding: 20,
    shadowColor: '#ff4b9a',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 10,
  },
  image: {
    width: 140,
    height: 140,
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#ffb3d9',
    marginBottom: 10,
  },
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#5b0c28ff',
    textAlign: 'center',
    marginBottom: 5,
  },
  rating: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginVertical: 8,
  },
  heartIcon: {
    marginHorizontal: 2,
  },
  deskripsi: {
    fontSize: 15,
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
    lineHeight: 22,
  },
  tombolTutup: {
    backgroundColor: '#ffb3d9',
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 25,
    shadowColor: '#ff4b9a',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
  },
  teksTutup: {
    color: '#5b0c28ff',
    fontWeight: '700',
    fontSize: 16,
  },
});
