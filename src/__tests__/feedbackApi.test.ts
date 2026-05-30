import {
  createFeedback,
  deleteFeedback,
  getFeedbackList,
} from '../api/feedbackApi';

describe('feedbackApi', () => {
  it('returns initial feedback list', async () => {
    const list = await getFeedbackList();
    expect(list.length).toBeGreaterThan(0);
  });

  it('creates a new feedback item', async () => {
    const newItem = await createFeedback({
      studentName: 'Test User',
      course: 'Testing Course',
      rating: 4,
      comment: 'This feedback is created during unit tests.',
    });
    expect(newItem.id).toBeDefined();
    expect(newItem.studentName).toBe('Test User');

    const list = await getFeedbackList();
    expect(list.some((item) => item.id === newItem.id)).toBe(true);
  });

  it('deletes an existing feedback item', async () => {
    const created = await createFeedback({
      studentName: 'Delete Me',
      course: 'Cleanup',
      rating: 3,
      comment: 'This item should be deleted.',
    });

    await deleteFeedback(created.id);
    const list = await getFeedbackList();
    expect(list.some((item) => item.id === created.id)).toBe(false);
  });
});
