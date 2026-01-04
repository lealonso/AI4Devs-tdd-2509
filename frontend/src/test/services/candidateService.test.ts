import { uploadCV, sendCandidateData } from '../../services/candidateService';
import axios from 'axios';

// Mock de axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('candidateService - Recepción de Datos del Formulario', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('uploadCV', () => {
    it('should upload a CV file successfully', async () => {
      const mockFile = new File(['test content'], 'test.pdf', { type: 'application/pdf' });
      const mockResponse = {
        data: {
          filePath: 'uploads/test.pdf',
          fileType: 'application/pdf',
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      const result = await uploadCV(mockFile);

      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/upload',
        expect.any(FormData),
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );
    });

    it('should throw an error when upload fails', async () => {
      const mockFile = new File(['test content'], 'test.pdf', { type: 'application/pdf' });
      const mockError = {
        response: {
          data: 'Upload failed',
        },
      };

      mockedAxios.post.mockRejectedValue(mockError);

      await expect(uploadCV(mockFile)).rejects.toThrow('Error al subir el archivo:');
    });
  });

  describe('sendCandidateData - Recepción de datos del formulario', () => {
    it('debe enviar datos básicos del candidato correctamente', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
        phone: '612345678',
      };

      const mockResponse = {
        data: {
          id: 1,
          ...candidateData,
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      // Act
      const result = await sendCandidateData(candidateData);

      // Assert
      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
      expect(mockedAxios.post).toHaveBeenCalledTimes(1);
    });

    it('debe enviar datos completos del candidato con educación, experiencia y CV', async () => {
      // Arrange
      const candidateData = {
        firstName: 'María',
        lastName: 'García',
        email: 'maria.garcia@example.com',
        phone: '712345678',
        address: 'Calle Principal 123',
        educations: [
          {
            institution: 'Universidad Test',
            title: 'Ingeniería Informática',
            startDate: '2020-01-01',
            endDate: '2024-01-01',
          },
        ],
        workExperiences: [
          {
            company: 'Empresa Test',
            position: 'Desarrollador',
            description: 'Desarrollo de software',
            startDate: '2024-02-01',
            endDate: '2024-12-31',
          },
        ],
        cv: {
          filePath: 'uploads/cv-maria.pdf',
          fileType: 'application/pdf',
        },
      };

      const mockResponse = {
        data: {
          id: 2,
          message: 'Candidate added successfully',
          data: candidateData,
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      // Act
      const result = await sendCandidateData(candidateData);

      // Assert
      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
      expect(mockedAxios.post).toHaveBeenCalledTimes(1);
    });

    it('debe manejar error de validación del servidor', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
      };

      const mockError = {
        response: {
          data: 'Validation failed',
          status: 400,
        },
      };

      mockedAxios.post.mockRejectedValue(mockError);

      // Act & Assert
      await expect(sendCandidateData(candidateData)).rejects.toThrow('Error al enviar datos del candidato:');
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });

    it('debe manejar error de red o conexión', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Pedro',
        lastName: 'Sánchez',
        email: 'pedro.sanchez@example.com',
        phone: '612345678',
      };

      const networkError = {
        message: 'Network Error',
        code: 'ECONNABORTED',
      };

      mockedAxios.post.mockRejectedValue(networkError);

      // Act & Assert
      await expect(sendCandidateData(candidateData)).rejects.toThrow('Error al enviar datos del candidato:');
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });
  });

  describe('sendCandidateData - Casos extremos', () => {
    it('debe manejar candidato con múltiples educaciones y experiencias', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Carlos',
        lastName: 'López',
        email: 'carlos.lopez@example.com',
        phone: '912345678',
        educations: [
          {
            institution: 'Universidad A',
            title: 'Grado',
            startDate: '2015-09-01',
            endDate: '2019-06-30',
          },
          {
            institution: 'Universidad B',
            title: 'Máster',
            startDate: '2019-09-01',
            endDate: '2021-06-30',
          },
        ],
        workExperiences: [
          {
            company: 'Empresa A',
            position: 'Junior',
            description: 'Desarrollo frontend',
            startDate: '2020-01-01',
            endDate: '2021-12-31',
          },
          {
            company: 'Empresa B',
            position: 'Senior',
            description: 'Arquitectura',
            startDate: '2022-01-01',
            endDate: null,
          },
        ],
      };

      const mockResponse = {
        data: {
          id: 3,
          message: 'Candidate added successfully',
          data: candidateData,
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      // Act
      const result = await sendCandidateData(candidateData);

      // Assert
      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
      expect(candidateData.educations).toHaveLength(2);
      expect(candidateData.workExperiences).toHaveLength(2);
    });

    it('debe manejar candidato sin campos opcionales', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Laura',
        lastName: 'Fernández',
        email: 'laura.fernandez@example.com',
        // Sin phone, address, educations, workExperiences, cv
      };

      const mockResponse = {
        data: {
          id: 4,
          message: 'Candidate added successfully',
          data: candidateData,
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      // Act
      const result = await sendCandidateData(candidateData);

      // Assert
      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
      expect((candidateData as any).phone).toBeUndefined();
      expect((candidateData as any).address).toBeUndefined();
    });

    it('debe manejar error cuando el email ya existe', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Ana',
        lastName: 'Martínez',
        email: 'duplicado@example.com',
        phone: '612345678',
      };

      const mockError = {
        response: {
          data: {
            message: 'Error adding candidate',
            error: 'The email already exists in the database',
          },
          status: 400,
        },
      };

      mockedAxios.post.mockRejectedValue(mockError);

      // Act & Assert
      await expect(sendCandidateData(candidateData)).rejects.toThrow('Error al enviar datos del candidato:');
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });

    it('debe manejar error 500 del servidor', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Roberto',
        lastName: 'Díaz',
        email: 'roberto.diaz@example.com',
        phone: '612345678',
      };

      const mockError = {
        response: {
          data: {
            message: 'Error interno del servidor',
          },
          status: 500,
        },
      };

      mockedAxios.post.mockRejectedValue(mockError);

      // Act & Assert
      await expect(sendCandidateData(candidateData)).rejects.toThrow('Error al enviar datos del candidato:');
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });

    it('debe manejar candidato con CV pero sin otros datos adicionales', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Sara',
        lastName: 'Ruiz',
        email: 'sara.ruiz@example.com',
        phone: '612345678',
        cv: {
          filePath: 'uploads/cv-sara.pdf',
          fileType: 'application/pdf',
        },
        // Sin educations ni workExperiences
      };

      const mockResponse = {
        data: {
          id: 5,
          message: 'Candidate added successfully',
          data: candidateData,
        },
      };

      mockedAxios.post.mockResolvedValue(mockResponse);

      // Act
      const result = await sendCandidateData(candidateData);

      // Assert
      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
      expect(candidateData.cv).toBeDefined();
      expect((candidateData as any).educations).toBeUndefined();
      expect((candidateData as any).workExperiences).toBeUndefined();
    });

    it('debe manejar error cuando response.data es undefined', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
      };

      const mockError = {
        response: undefined,
        message: 'Request failed',
      };

      mockedAxios.post.mockRejectedValue(mockError);

      // Act & Assert
      await expect(sendCandidateData(candidateData)).rejects.toThrow();
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });
  });
});

