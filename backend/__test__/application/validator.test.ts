import { validateCandidateData } from '../../src/application/validator';

describe('Validator', () => {
  describe('validateCandidateData', () => {
    it('should validate a valid candidate data', () => {
      const validCandidate = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
        phone: '612345678',
        address: 'Calle Principal 123',
        educations: [
          {
            institution: 'Universidad Test',
            title: 'Ingeniería',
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
          filePath: 'uploads/test.pdf',
          fileType: 'application/pdf',
        },
      };

      expect(() => validateCandidateData(validCandidate)).not.toThrow();
    });

    it('should throw error for invalid email', () => {
      const invalidCandidate = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'invalid-email',
        phone: '612345678',
      };

      expect(() => validateCandidateData(invalidCandidate)).toThrow('Invalid email');
    });

    it('should throw error for invalid phone number', () => {
      const invalidCandidate = {
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
        phone: '123456789', // Invalid phone (doesn't start with 6, 7, or 9)
      };

      expect(() => validateCandidateData(invalidCandidate)).toThrow('Invalid phone');
    });

    it('should throw error for invalid first name', () => {
      const invalidCandidate = {
        firstName: 'J', // Too short
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
      };

      expect(() => validateCandidateData(invalidCandidate)).toThrow('Invalid name');
    });

    it('should allow editing existing candidate (with id)', () => {
      const candidateWithId = {
        id: 1,
        firstName: 'Juan',
        lastName: 'Pérez',
        email: 'juan.perez@example.com',
      };

      expect(() => validateCandidateData(candidateWithId)).not.toThrow();
    });
  });
});

