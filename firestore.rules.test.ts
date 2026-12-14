import fs from 'fs';
import {
  assertFails,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import {
  collection,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';

/**
 * Phase 0 — Dirty Dozen Adversarial Security Test Suite
 * Validates all 12 attack vectors from security_spec.md return PERMISSION_DENIED.
 */
export async function runDirtyDozenSecurityTests(): Promise<void> {
  const testEnv: RulesTestEnvironment = await initializeTestEnvironment({
    projectId: 'demo-deriv-dark-studio',
    firestore: {
      rules: fs.readFileSync('firestore.rules', 'utf8'),
    },
  });

  const unauthedDb = testEnv.unauthenticatedContext().firestore();
  const unverifiedDb = testEnv
    .authenticatedContext('user_1', { email_verified: false })
    .firestore();
  const user1Db = testEnv
    .authenticatedContext('user_1', { email_verified: true })
    .firestore();

  const validSkillBase = {
    ownerId: 'user_1',
    slug: 'dark-viral',
    filePath: '/skills/dark-viral/SKILL.md',
    title: 'Viral Skill',
    category: 'Viral',
    summary: 'Valid summary',
    coreTriggers: ['Hook 3s'],
    validationChecklist: ['Check 1'],
    markdownContent: '# Skill',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  // 1. Unauthenticated write -> PERMISSION_DENIED
  await assertFails(setDoc(doc(unauthedDb, 'skills', 'sk_1'), validSkillBase));

  // 2. Unverified email spoof -> PERMISSION_DENIED
  await assertFails(setDoc(doc(unverifiedDb, 'skills', 'sk_1'), validSkillBase));

  // 3. Identity spoofing (ownerId != uid) -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'skills', 'sk_1'), { ...validSkillBase, ownerId: 'user_2' })
  );

  // 4. Shadow/Ghost field injection -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'skills', 'sk_1'), { ...validSkillBase, isAdmin: true })
  );

  // 5. ID Poisoning (>128 chars) -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'skills', 'x'.repeat(140)), validSkillBase)
  );

  // 6. Client timestamp forgery -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'skills', 'sk_1'), {
      ...validSkillBase,
      createdAt: Timestamp.fromMillis(100000),
    })
  );

  // Seed valid skill through rules bypass for update tests
  await testEnv.withSecurityRulesDisabled(async (ctx) => {
    await setDoc(doc(ctx.firestore(), 'skills', 'sk_seed'), {
      ...validSkillBase,
      createdAt: Timestamp.fromMillis(500000),
      updatedAt: Timestamp.fromMillis(500000),
    });
  });

  // 7. Owner mutation on update -> PERMISSION_DENIED
  await assertFails(
    updateDoc(doc(user1Db, 'skills', 'sk_seed'), {
      ownerId: 'user_2',
      updatedAt: serverTimestamp(),
    })
  );

  // 8. CreatedAt tampering on update -> PERMISSION_DENIED
  await assertFails(
    updateDoc(doc(user1Db, 'skills', 'sk_seed'), {
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // 9. Value poisoning on update -> PERMISSION_DENIED
  await assertFails(
    updateDoc(doc(user1Db, 'skills', 'sk_seed'), {
      markdownContent: 99999,
      updatedAt: serverTimestamp(),
    })
  );

  // 10. Orphaned script creation (channel does not exist) -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'scripts', 'sc_orphan'), {
      ownerId: 'user_1',
      channelId: 'non_existent_channel',
      title: 'Test',
      platform: 'TikTok',
      duration: '50s',
      triggerUsed: 'Hook',
      hook0to3s: 'Hook',
      retentionLoop12s: 'Loop',
      bodyDevelopment: 'Body',
      payoffAndApiBridge: 'CTA',
      visualDirection: 'Visual',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  // 11. Cross-tenant unscoped list scraping -> PERMISSION_DENIED
  await assertFails(getDocs(collection(user1Db, 'skills')));

  // 12. Array overflow (>8 items on coreTriggers) -> PERMISSION_DENIED
  await assertFails(
    setDoc(doc(user1Db, 'skills', 'sk_overflow'), {
      ...validSkillBase,
      coreTriggers: Array.from({ length: 15 }, (_, i) => `t_${i}`),
    })
  );

  // 13. Orphaned avatar creation (channel does not exist) & unscoped avatars list -> PERMISSION_DENIED
  await assertFails(getDocs(collection(user1Db, 'avatars')));
  await assertFails(
    setDoc(doc(user1Db, 'avatars', 'av_orphan'), {
      ownerId: 'user_1',
      avatarNumber: '01',
      channelId: 'missing_channel',
      fullName: 'Lucas',
      stageName: 'Lucas Quant',
      handle: '@lucasquant.api',
      age: '25 anos',
      archetype: 'Rebelde',
      aesthetic: 'Raw Smartphone',
      frontalKeyframeUrl: '/assets/a.jpeg',
      candidLifestyleUrl: '/assets/b.jpeg',
      markdownAssetUrl: '/assets/c.md',
      biometricAnchors: ['Óculos'],
      scenicProps: ['Sala'],
      voiceModel: 'Eleven v2',
      voiceWpm: '160 WPM',
      voiceStability: '62%',
      voiceSimilarity: '82%',
      voiceStyle: '8%',
      voicePostProcessing: '-48dB room tone',
      promptLipSync9x16: 'Prompt 9:16',
      promptYoutube16x9: 'Prompt 16:9',
      promptMotionI2V: 'Prompt motion',
      antiFakeChecklist: ['Check 1'],
      bibleMarkdown: '# Bible',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    })
  );

  await testEnv.cleanup();
}
