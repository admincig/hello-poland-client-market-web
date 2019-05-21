import { pxToRem, buildVariant } from './typographyUtils';

/*
 * Tests
 */

describe('typographyUtils function tests', () => {
  describe('pxToRem function tests', () => {
    it('should convert px to rems with defaultHtmlFontSize', () => {
      const expectedValue = '1.5rem';
      expect(pxToRem(24)).toEqual(expectedValue);
    });

    it('should convert px to rems with specified htmlFontSize', () => {
      const expectedValue = '1rem';
      expect(pxToRem(24, { htmlFontSize: 24 })).toEqual(expectedValue);
    });
  });

  describe('buildVariant function tests', () => {
    it('should build new typography variant with defaultFontFamily', () => {
      const expectedValue = {
        fontWeight: 400,
        fontSize: '1.5rem',
        letterSpacing: '0em',
        lineHeight: 1.33,
        fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
      };
      expect(buildVariant(400, 24, 0, 1.33)).toEqual(expectedValue);
    });

    it('should build new typography variant with specified fontFamily', () => {
      const expectedValue = {
        fontWeight: 400,
        fontSize: '1.5rem',
        letterSpacing: '0em',
        lineHeight: 1.33,
        fontFamily: '"Times New Roman", Times, serif',
      };
      expect(buildVariant(400, 24, 0, 1.33, { fontFamily: '"Times New Roman", Times, serif' })).toEqual(expectedValue);
    });

    it('should build new typography variant with letterSpacing set to 0em due to fontFamily other than defaultFontFamily', () => {
      const expectedValue = {
        fontWeight: 400,
        fontSize: '1.5rem',
        letterSpacing: '0em',
        lineHeight: 1.33,
        fontFamily: '"Times New Roman", Times, serif',
      };
      expect(buildVariant(400, 24, 100, 1.33, { fontFamily: '"Times New Roman", Times, serif' })).toEqual(expectedValue);
    });
  });
});
