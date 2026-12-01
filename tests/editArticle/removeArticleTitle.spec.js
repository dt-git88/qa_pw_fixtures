import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { TITLE_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

test.beforeEach(
  async ({
    page,
    user,
    articleWithoutTags,
    homePage,
    createArticlePage,
    viewArticlePage,
  }) => {
    await signUpUser(page, user);
    await homePage.clickNewArticleLink();
    await createArticlePage.submitCreateArticleForm(articleWithoutTags);
    await viewArticlePage.assertArticleTitleIsVisible(articleWithoutTags.title);
  },
);

test('Remove an article title for the existing article', async ({
  articleWithoutTags,
  viewArticlePage,
  editArticlePage,
}) => {
  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current title', async () => {
    await editArticlePage.assertTitleFieldHasValue(articleWithoutTags.title);
  });

  await test.step('Clear the title', async () => {
    await editArticlePage.fillTitleField('');
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Check the empty title error is shown', async () => {
    await editArticlePage.assertErrorMessageContainsText(TITLE_CANNOT_BE_EMPTY);
  });
});
