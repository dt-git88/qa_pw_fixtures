import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/ui/actions/auth/signUpUser';
import { generateNewArticleData } from '../../src/common/testData/generateNewArticleData';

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

test('Edit the article title by adding an emoji', async ({
  logger,
  articleWithoutTags,
  viewArticlePage,
  editArticlePage,
}) => {
  const newTitle = `${generateNewArticleData(logger).title} 😀`;

  await test.step('Open the edit article form', async () => {
    await viewArticlePage.clickEditArticleButton();
  });

  await test.step('Check the form has the current title', async () => {
    await editArticlePage.assertTitleFieldHasValue(articleWithoutTags.title);
  });

  await test.step('Enter the new title with an emoji', async () => {
    await editArticlePage.fillTitleField(newTitle);
  });

  await test.step('Update the article', async () => {
    await editArticlePage.clickUpdateArticleButton();
  });

  await test.step('Reload the article page', async () => {
    await viewArticlePage.reloadArticlePage();
  });

  await test.step('Check the article has the new title', async () => {
    await viewArticlePage.assertArticleTitleIsVisible(newTitle);
  });
});
