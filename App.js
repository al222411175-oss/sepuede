import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,TextInput, Button, ScrollView, FlatList } from 'react-native';
import { useState}  from 'react';

export default function App() {
  const [empresas, setEmpresas]= useState([]);
  const [nuevaEmpresa,setNuevaEmpresa]= useState({
    nombre: '',
    tamaño: '',
    direccion: '',
    telefono: ''
  });

  const [vacantes, setVacentes]= useState([]);
  const [nuevaVacante, setNuevaVacante]= useState({
    id_empresa: '',
    puesto: '',
    descripcion: '',
    salario: '',
    modaidad: 'presencial',
    estatus: 'activa'
  });
  
  const [postulaciones, setPostulaciones]= useState([]);
  const [nuevaPostulacion, setNuevaPostulacion]= useState({
    id_vacante: '',
    nombre_postulante: '',
    correo: '',
    telefono: '',
    cv_url: '',
    estatus: 'pendiente'
  });

  const handleEmpresaChange = (campo, valor) => {
    setNuevaEmpresa({... nuevaEmpresa, [campo]: valor});
  };

  const handleVacanteChange = (campo, valor) => {
    setNuevaVacante({...nuevaVacante, [campo]: valor});
  };

  const handlePostulacionChange = (campo, valor) => {
    setNuevaPostulacion({...nuevaPostulacion, [campo]: valor});
  };

  const agregarEmpresa = () => {
    const empresaConId = {
      ...nuevaEmpresa
      id_empresa: Date.now().toString(),
      fecha_registro: new Date().toISOString()
    };
    setEmpresas([...empresas, empresaConId]);
    setNuevaEmpresa({ nombre: '', tamaño: '', direccion: '', telefono: '' });
  };

  const agregarVacante = () => {
    const vacanteConId = {
      ...nuevaVacante,
      id_vacante: Date.now().toString(),
      fecha_publicacion: new Date().toISOString()
    };
  setVacantes([...vacantes, vacanteConId]);
  setNuevaVacante({
    id_empresa: '',
    puesto: '',
    descripcion: '',
    salario: '',
    modalidad: 'presencial',
    estatus: 'activa'
  });
 };
 
 const agregarPostulacion = () => {
  const postulacionConId = {
    ...nuevaPostulacion,
    id_postulacion: Date.now().toString(),
    fecha_postulacion: new Date().toISOString()
  };
  setPostulaciones([...postulaciones, postulacionConId]);
  setNuevaPostulacion({
    id_vacante: '',
    nombre_postulante: '',
    correo: '',
    telefono: '',
    cv_url: '',
    estatus: 'pendiente'
  });
};


  return (
    <View style={styles.container}>
      <ScrollView style={styles.ScrollView}></ScrollView>
      <View style={styles.section}></View>
      <Text style={styles.sectionTitle}>Empresas</Text>
      <TextInput
       style={styles.input}
       placeholder="Nombre de la empresa"
       value={nuevaEmpresa.nombre}
       onChangeText={(text) => handleEmpresaChange('nombre', text)}
      />
      <TextInput
       style={styles.input}
       placeholder="Tamaño"
       value={nuevaEmpresa.tamaño}
       onChangeText={(text) => handleEmpresaChange('tamaño', text)}
      />
      <TextInput
       style={styles.input}
       placeholder="Dirección"
       value={nuevaEmpresa.direccion}
       onChangeText={(text) => handleEmpresaChange('direccion', text)}
      />
      <TextInput
       style={styles.input}
       placeholder="Teléfono"
       value={nuevaEmpresa.telefono}
       onChangeText={(text) => handleEmpresaChange('telefono', text)}
       keyboardType="phone-pad"
      />
      <Button title="Agregar Empresa" onPress={agregarEmpresa} />

      <Text style={styles.listTitle}>Empresas Registradas:</Text>

      <FlatList
       data={empresas}
       keyExtractor={(item) => item.id_empresa}
       renderItem={({ item }) => (
        <View style={styles.listItem}>
          <Text><Text style={styles.label}>Nombre:</Text> {item.nombre}</Text>
          <Text><Text style={styles.label}>Tamaño:</Text> {item.tamaño}</Text>
          <Text><Text style={styles.label}>Teléfono:</Text> {item.telefono}</Text>
          </View>
       )}
     />
  

   <View style={styles.section}>
     <Text style={styles.sectionTitle}>Vacantes</Text>
     <TextInput
      style={styles.input}
      placeholder="ID de la empresa"
      value={nuevaVacante.id_empresa}
      onChangeText={(text) => handleVacanteChange('id_empresa', text)}
    />
    <TextInput
     style={styles.input}
     placeholder="Puesto"
     value={nuevaVacante.puesto}
     onChangeText={(text) => handleVacanteChange('puesto', text)}
    />
    <TextInput
    style={[styles.input, styles.textArea]}
    placeholder="Descripción"
    value={nuevaVacante.descripcion}
    onChangeText={(text) => handleVacanteChange('descripcion', text)}
     multiline
    />
    <TextInput
     style={styles.input}
     placeholder="Salario"
     value={nuevaVacante.salario}
     onChangeText={(text) => handleVacanteChange('salario', text)}
     keyboardType="numeric"
    />
    <Text>Modalidad:</Text>
    <View style={styles.radioGroup}></View>
    <Text>
      <Text>Presencial</Text>
       <input
       type="radio"
       value="presencial"
       checked={nuevaVacante.modalidad === 'presencial'}
       onChange={() => handleVacanteChange('modalidad', 'presencial')}
      />
    </Text>
    <Text>
      <Text>Remoto</Text>
      <input
      type="radio"
      value="remoto"
      checked={nuevaVacante.modalidad === 'remoto'}
      onChange={() => handleVacanteChange('modalidad', 'remoto')}
    />
    </Text>
    <Text>
      <Text>Híbrido</Text>
      <input
       type="radio"
       value="hibrido"
       checked={nuevaVacante.modalidad === 'hibrido'}
       onChange={() => handleVacanteChange('modalidad', 'hibrido')}
      />
    </Text>
    </View>
    <Button title="Agregar Vacante" onPress={agregarVacante} />

    <Text style={styles.listTitle}>Vacantes Activas:</Text>
    <FlatList
     data={vacantes}
     keyExtractor={(item) => item.id_vacante}
     renderItem={({ item }) => (
      <View style={styles.listItem}>
       <Text><Text style={styles.label}>Puesto:</Text> {item.puesto}</Text>
       <Text><Text style={styles.label}>Modalidad:</Text> {item.modalidad}</Text>
       <Text><Text style={styles.label}>Salario:</Text> ${item.salario}</Text>
      </View>
    )}
  />

<View style={styles.section}></View>
<Text style={styles.sectionTitle}>Postulaciones</Text>
<TextInput
 style={styles.input}
 placeholder="ID de la vacante"
 value={nuevaPostulacion.id_vacante}
 onChangeText={(text) => handlePostulacionChange('id_vacante', text)}
/>
<TextInput
 style={styles.input}
 placeholder="Nombre del postulante"
 value={nuevaPostulacion.nombre_postulante}
 onChangeText={(text) => handlePostulacionChange('nombre_postulante', text)}
 />
<TextInput
 style={styles.input}
 placeholder="Correo electrónico"
 value={nuevaPostulacion.correo}
 onChangeText={(text) => handlePostulacionChange('correo', text)}
 keyboardType="email-address"
/>
<TextInput
 style={styles.input}
 placeholder="Teléfono"
 value={nuevaPostulacion.telefono}
 onChangeText={(text) => handlePostulacionChange('telefono', text)}
 keyboardType="phone-pad"
/>
<TextInput
 style={styles.input}
 placeholder="URL del CV"
 value={nuevaPostulacion.cv_url}
 onChangeText={(text) => handlePostulacionChange('cv_url', text)}
/>
<Button title="Enviar Postulación" onPress={agregarPostulacion} />

<Text style={styles.listTitle}>Postulaciones Recientes:</Text>

<FlatList 
 data={postulaciones}
 keyExtractor={(item) => item.id_postulacion}
 renderItem={({ item }) => (
  <View style={styles.listItem}>
    <Text><Text style={styles.label}>Postulante:</Text> {item.nombre_postulante}</Text>
    <Text><Text style={styles.label}>Correo:</Text> {item.correo}</Text>
    <Text><Text style={styles.label}>Estado:</Text> {item.estatus}</Text>
  </View>
)}
/>
<View>
</ScrollView>
<StatusBar style="auto" />
</View>
);

}
    const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
    paddingTop: 50,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 30,
    padding: 15,
    backgroundColor: '#f9f9f9',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  input: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 10,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  radioGroup: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 15,
  },
  listTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 10,
  },
  listItem: {
    backgroundColor: '#fff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: '#eee',
  },
  label: {
    fontWeight: 'bold',
    color: '#555',
  },
});
