import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffffff',
    alignItems: 'center',
    paddingTop: 62,
  },
  TopHeader:{
  backgroundColor: '#112B11',
  width: '100%',
  height: 80,
  fontSize: 24,
  alignItems: 'center',
  justifyContent: 'center',
  
  },

  TopHeaderText:{
    color: '#ffffff',
    fontSize: 24,
    fontWeight: 'bold',
    
    fontFamily: 'PlusJakartaSans-Bold',
  },

  logo: {
    marginTop: 16,
    height: 104,
    width: 109,
  },
  form: {
    width: '100%',
    paddingHorizontal: 16,
    gap: 7,
    marginTop: 42,
  },
  content: {
    flex: 1,
    width: '100%',
    backgroundColor: '#FFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    marginTop: 24,
    paddingTop: 32,
    padding: 24,
  },
  header: {
    width: '100%',
    flexDirection: 'row',
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E4E6EC',
    paddingBottom: 12,
  },
  clearButton: {
    marginLeft: 'auto',
  },
  clearText: {
    fontSize: 12,
    color: '#828282',
    fontWeight: '600',
  },
  separator: {
    width: '100%',
    height: 1,
    backgroundColor: '#EEF0F5',
    marginVertical: 16,
  },
  listContent: {
    paddingTop: 24,
    paddingBottom: 62,
  },
  empty: {
    fontSize: 14,
    color: '#808080',
    textAlign: 'center',
  },
});
