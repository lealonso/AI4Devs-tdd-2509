import { addCandidate } from '../../application/services/candidateService';
import { Candidate } from '../../domain/models/Candidate';
import { Education } from '../../domain/models/Education';
import { WorkExperience } from '../../domain/models/WorkExperience';
import { Resume } from '../../domain/models/Resume';
import { validateCandidateData } from '../../application/validator';

// Mock de los modelos de dominio
jest.mock('../../domain/models/Candidate');
jest.mock('../../domain/models/Education');
jest.mock('../../domain/models/WorkExperience');
jest.mock('../../domain/models/Resume');
jest.mock('../../application/validator');

const MockedCandidate = Candidate as jest.MockedClass<typeof Candidate>;
const MockedEducation = Education as jest.MockedClass<typeof Education>;
const MockedWorkExperience = WorkExperience as jest.MockedClass<typeof WorkExperience>;
const MockedResume = Resume as jest.MockedClass<typeof Resume>;
const mockedValidateCandidateData = validateCandidateData as jest.MockedFunction<typeof validateCandidateData>;

describe('candidateService - Guardado en Base de Datos', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('addCandidate - Casos de éxito', () => {
    it('debe guardar un candidato básico sin educación, experiencia o CV', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
        phone: '612345678',
        address: 'Calle Principal 123',
      };

      const mockSavedCandidate = {
        id: 1,
        ...candidateData,
      };

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(candidateData);
      expect(MockedCandidate).toHaveBeenCalledWith(candidateData);
      expect(mockCandidateInstance.save).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockSavedCandidate);
    });

    it('debe guardar un candidato completo con educación, experiencia laboral y CV', async () => {
      // Arrange
      const candidateData = {
        firstName: 'María',
        lastName: 'García',
        email: 'maria.garcia@example.com',
        phone: '712345678',
        address: 'Avenida Secundaria 456',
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
            position: 'Desarrollador Senior',
            description: 'Desarrollo de aplicaciones web',
            startDate: '2024-02-01',
            endDate: '2024-12-31',
          },
        ],
        cv: {
          filePath: 'uploads/cv-maria.pdf',
          fileType: 'application/pdf',
        },
      };

      const mockSavedCandidate = {
        id: 2,
        firstName: candidateData.firstName,
        lastName: candidateData.lastName,
        email: candidateData.email,
        phone: candidateData.phone,
        address: candidateData.address,
      };

      const mockEducationInstance = {
        save: jest.fn().mockResolvedValue({ id: 1, ...candidateData.educations[0] }),
        candidateId: undefined,
      };

      const mockWorkExperienceInstance = {
        save: jest.fn().mockResolvedValue({ id: 1, ...candidateData.workExperiences[0] }),
        candidateId: undefined,
      };

      const mockResumeInstance = {
        save: jest.fn().mockResolvedValue({ id: 1, ...candidateData.cv }),
        candidateId: undefined,
      };

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      MockedEducation.mockImplementation(() => mockEducationInstance as any);
      MockedWorkExperience.mockImplementation(() => mockWorkExperienceInstance as any);
      MockedResume.mockImplementation(() => mockResumeInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(candidateData);
      expect(MockedCandidate).toHaveBeenCalledWith(candidateData);
      expect(mockCandidateInstance.save).toHaveBeenCalledTimes(1);
      expect(MockedEducation).toHaveBeenCalledWith(candidateData.educations[0]);
      expect(mockEducationInstance.candidateId).toBe(mockSavedCandidate.id);
      expect(mockEducationInstance.save).toHaveBeenCalledTimes(1);
      expect(MockedWorkExperience).toHaveBeenCalledWith(candidateData.workExperiences[0]);
      expect(mockWorkExperienceInstance.candidateId).toBe(mockSavedCandidate.id);
      expect(mockWorkExperienceInstance.save).toHaveBeenCalledTimes(1);
      expect(MockedResume).toHaveBeenCalledWith(candidateData.cv);
      expect(mockResumeInstance.candidateId).toBe(mockSavedCandidate.id);
      expect(mockResumeInstance.save).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockSavedCandidate);
    });
  });

  describe('addCandidate - Validación de datos', () => {
    it('debe lanzar error cuando la validación falla', async () => {
      // Arrange
      const invalidCandidateData = {
        firstName: 'J', // Nombre muy corto
        lastName: 'Pérez',
        email: 'email-invalido', // Email inválido
        phone: '123456789', // Teléfono inválido
      };

      const validationError = new Error('Invalid name');
      mockedValidateCandidateData.mockImplementation(() => {
        throw validationError;
      });

      // Act & Assert
      await expect(addCandidate(invalidCandidateData)).rejects.toThrow('Invalid name');
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(invalidCandidateData);
      expect(MockedCandidate).not.toHaveBeenCalled();
    });

    it('debe lanzar error cuando el email ya existe en la base de datos', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'duplicado@example.com',
        phone: '612345678',
      };

      const mockCandidateInstance = {
        save: jest.fn().mockRejectedValue({ code: 'P2002' }),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act & Assert
      await expect(addCandidate(candidateData)).rejects.toThrow('The email already exists in the database');
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(candidateData);
      expect(MockedCandidate).toHaveBeenCalledWith(candidateData);
      expect(mockCandidateInstance.save).toHaveBeenCalledTimes(1);
    });
  });

  describe('addCandidate - Casos extremos', () => {
    it('debe manejar candidato con múltiples educaciones', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Carlos',
        lastName: 'López',
        email: 'carlos.lopez@example.com',
        phone: '912345678',
        educations: [
          {
            institution: 'Universidad A',
            title: 'Grado en Informática',
            startDate: '2015-09-01',
            endDate: '2019-06-30',
          },
          {
            institution: 'Universidad B',
            title: 'Máster en IA',
            startDate: '2019-09-01',
            endDate: '2021-06-30',
          },
          {
            institution: 'Universidad C',
            title: 'Doctorado',
            startDate: '2021-09-01',
            endDate: '2024-06-30',
          },
        ],
      };

      const mockSavedCandidate = { id: 3, ...candidateData };
      const mockEducationInstances = candidateData.educations.map(() => ({
        save: jest.fn().mockResolvedValue({ id: Math.floor(Math.random() * 1000) }),
        candidateId: undefined,
      }));

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      let educationIndex = 0;
      MockedEducation.mockImplementation(() => mockEducationInstances[educationIndex++] as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(result).toEqual(mockSavedCandidate);
      expect(MockedEducation).toHaveBeenCalledTimes(3);
      mockEducationInstances.forEach((eduInstance) => {
        expect(eduInstance.candidateId).toBe(mockSavedCandidate.id);
        expect(eduInstance.save).toHaveBeenCalledTimes(1);
      });
    });

    it('debe manejar candidato con múltiples experiencias laborales', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Ana',
        lastName: 'Martínez',
        email: 'ana.martinez@example.com',
        phone: '612345678',
        workExperiences: [
          {
            company: 'Empresa A',
            position: 'Junior Developer',
            description: 'Desarrollo frontend',
            startDate: '2020-01-01',
            endDate: '2021-12-31',
          },
          {
            company: 'Empresa B',
            position: 'Mid Developer',
            description: 'Desarrollo fullstack',
            startDate: '2022-01-01',
            endDate: '2023-12-31',
          },
          {
            company: 'Empresa C',
            position: 'Senior Developer',
            description: 'Arquitectura de software',
            startDate: '2024-01-01',
            endDate: null,
          },
        ],
      };

      const mockSavedCandidate = { id: 4, ...candidateData };
      const mockWorkExperienceInstances = candidateData.workExperiences.map(() => ({
        save: jest.fn().mockResolvedValue({ id: Math.floor(Math.random() * 1000) }),
        candidateId: undefined,
      }));

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      let experienceIndex = 0;
      MockedWorkExperience.mockImplementation(() => mockWorkExperienceInstances[experienceIndex++] as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(result).toEqual(mockSavedCandidate);
      expect(MockedWorkExperience).toHaveBeenCalledTimes(3);
      mockWorkExperienceInstances.forEach((expInstance) => {
        expect(expInstance.candidateId).toBe(mockSavedCandidate.id);
        expect(expInstance.save).toHaveBeenCalledTimes(1);
      });
    });

    it('debe manejar error genérico de base de datos', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Pedro',
        lastName: 'Sánchez',
        email: 'pedro.sanchez@example.com',
        phone: '612345678',
      };

      const databaseError = new Error('Database connection failed');
      const mockCandidateInstance = {
        save: jest.fn().mockRejectedValue(databaseError),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act & Assert
      await expect(addCandidate(candidateData)).rejects.toThrow('Database connection failed');
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(candidateData);
      expect(MockedCandidate).toHaveBeenCalledWith(candidateData);
    });

    it('debe manejar candidato sin campos opcionales (phone, address)', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Laura',
        lastName: 'Fernández',
        email: 'laura.fernandez@example.com',
      };

      const mockSavedCandidate = {
        id: 5,
        ...candidateData,
      };

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(mockedValidateCandidateData).toHaveBeenCalledWith(candidateData);
      expect(MockedCandidate).toHaveBeenCalledWith(candidateData);
      expect(mockCandidateInstance.save).toHaveBeenCalledTimes(1);
      expect(result).toEqual(mockSavedCandidate);
    });

    it('debe manejar candidato con CV pero sin educación ni experiencia', async () => {
      // Arrange
      const candidateData = {
        firstName: 'Roberto',
        lastName: 'Díaz',
        email: 'roberto.diaz@example.com',
        phone: '612345678',
        cv: {
          filePath: 'uploads/cv-roberto.pdf',
          fileType: 'application/pdf',
        },
      };

      const mockSavedCandidate = {
        id: 6,
        firstName: candidateData.firstName,
        lastName: candidateData.lastName,
        email: candidateData.email,
        phone: candidateData.phone,
      };

      const mockResumeInstance = {
        save: jest.fn().mockResolvedValue({ id: 1, ...candidateData.cv }),
        candidateId: undefined,
      };

      const mockCandidateInstance = {
        save: jest.fn().mockResolvedValue(mockSavedCandidate),
        education: [],
        workExperience: [],
        resumes: [],
      };

      MockedCandidate.mockImplementation(() => mockCandidateInstance as any);
      MockedResume.mockImplementation(() => mockResumeInstance as any);
      mockedValidateCandidateData.mockImplementation(() => {});

      // Act
      const result = await addCandidate(candidateData);

      // Assert
      expect(result).toEqual(mockSavedCandidate);
      expect(MockedResume).toHaveBeenCalledWith(candidateData.cv);
      expect(mockResumeInstance.candidateId).toBe(mockSavedCandidate.id);
      expect(mockResumeInstance.save).toHaveBeenCalledTimes(1);
      expect(MockedEducation).not.toHaveBeenCalled();
      expect(MockedWorkExperience).not.toHaveBeenCalled();
    });
  });
});

