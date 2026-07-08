import React from "react";
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
} from "react-native";

interface PasswordConfirmModalProps {
  visible: boolean;
  password: string;
  setPassword: (password: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

const PasswordConfirmModal: React.FC<PasswordConfirmModalProps> = ({
  visible,
  password,
  setPassword,
  onCancel,
  onConfirm,
}) => {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onCancel}
    >
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <Text style={styles.modalTitle}>Confirmation</Text>
          <Text style={styles.modalText}>
            Veuillez entrer votre mot de passe pour confirmer les modifications
          </Text>
          <TextInput
            style={styles.passwordInput}
            placeholder="Mot de passe"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            accessible={true}
            accessibilityLabel="Champ pour le mot de passe"
            accessibilityHint="Entrez votre mot de passe pour confirmer les modifications"
          />
          <View style={styles.modalButtons}>
            <TouchableOpacity
              style={[styles.modalButton, styles.buttonCancel]}
              onPress={onCancel}
              accessible={true}
              accessibilityLabel="Annuler"
              accessibilityHint="Annuler la modification du profil"
            >
              <Text style={styles.buttonCancelText}>Annuler</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalButton, styles.buttonConfirm]}
              onPress={onConfirm}
              disabled={!password}
              accessible={true}
              accessibilityLabel="Confirmer"
              accessibilityHint="Confirmer la modification du profil"
            >
              <Text style={styles.buttonConfirmText}>Confirmer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "90%",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  passwordInput: {
    backgroundColor: "#f5f5f5",
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    marginBottom: 20,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  modalButton: {
    borderRadius: 8,
    padding: 12,
    flex: 1,
    marginHorizontal: 5,
    alignItems: "center",
  },
  buttonCancel: {
    backgroundColor: "#f0f0f0",
  },
  buttonCancelText: {
    color: "#333",
    fontWeight: "500",
  },
  buttonConfirm: {
    backgroundColor: "#000",
  },
  buttonConfirmText: {
    color: "#fff",
    fontWeight: "500",
  },
});

export default PasswordConfirmModal;
