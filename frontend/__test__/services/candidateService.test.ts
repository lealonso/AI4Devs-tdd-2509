import { uploadCV, sendCandidateData } from '../../src/services/candidateService';
import axios from 'axios';

// Mock de axios
jest.mock('axios');
const mockedAxios = axios as jest.Mocked<typeof axios>;

describe('candidateService', () => {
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

  describe('sendCandidateData', () => {
    it('should send candidate data successfully', async () => {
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

      const result = await sendCandidateData(candidateData);

      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        'http://localhost:3010/candidates',
        candidateData
      );
    });

    it('should throw an error when sending candidate data fails', async () => {
      const candidateData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
      };

      const mockError = {
        response: {
          data: 'Validation failed',
        },
      };

      mockedAxios.post.mockRejectedValue(mockError);

      await expect(sendCandidateData(candidateData)).rejects.toThrow('Error al enviar datos del candidato:');
    });
  });
});

