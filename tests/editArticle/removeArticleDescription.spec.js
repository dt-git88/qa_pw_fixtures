import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { DESCRIPTION_CANNOT_BE_EMPTY } from '../../src/ui/constants/articleErrorMessages';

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

test('Remove an article description for the existing article', async ({
  articleWithoutTags,
  viewArticlePage,
  editArticlePage,
}) => {
  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current description', async () => {
    await editArticlePage.assertDescriptionFieldHasValue(
      articleWithoutTags.description,
    );
  });

  await test.step('Clear the description', async () => {
    await editArticlePage.fillDescriptionField('');
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Check the empty description error is shown', async () => {
    await editArticlePage.assertErrorMessageContainsText(
      DESCRIPTION_CANNOT_BE_EMPTY,
    );
  });
});
