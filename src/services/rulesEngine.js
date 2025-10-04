const rules = require('../data/rules.json');

/**
 * Looks up an ingredient in the rules, supporting exact and substring matches.
 * @param {string} ingredient - The ingredient to look up.
 * @returns {object[]} - An array of matching rules.
 */
const lookupIngredient = (ingredient) => {
  const lowerCaseIngredient = ingredient.toLowerCase();
  const matches = rules.filter(rule => {
    const lowerCaseRuleIngredient = rule.ingredient.toLowerCase();
    // Check for exact match or if the ingredient is a substring of the rule
    return lowerCaseIngredient === lowerCaseRuleIngredient || lowerCaseIngredient.includes(lowerCaseRuleIngredient);
  });
  return matches;
};

/**
 * Checks a list of ingredients against a set of rules and a user profile.
 * @param {string[]} ingredients - A list of ingredients from the food analysis.
 * @param {object} [user_profile={}] - Optional user profile (e.g., { allergies: ['peanuts'], conditions: ['diabetes'] }).
 * @returns {{alerts: object[], severity: string}} - An object containing a list of alerts and the highest severity level.
 */
const check = (ingredients, user_profile = {}) => {
  if (!ingredients || ingredients.length === 0) {
    return { alerts: [], severity: 'none' };
  }

  const alerts = [];
  let highestSeverity = 'none';
  const severityOrder = { 'none': 0, 'low': 1, 'medium': 2, 'high': 3 };

  ingredients.forEach(ingredient => {
    const matchingRules = lookupIngredient(ingredient);

    matchingRules.forEach(rule => {
      let addAlert = false;
      // Rule of type 'allergy' is always relevant if the user has that allergy
      if (rule.type === 'allergy' && user_profile.allergies?.includes(rule.ingredient)) {
        addAlert = true;
      }
      // Rule of type 'condition' is relevant if the user has that condition
      else if (rule.type === 'condition' && user_profile.conditions?.includes(rule.condition)) {
        addAlert = true;
      }
      // Rule of type 'med_conflict' is relevant if the user is on that medication
      else if (rule.type === 'med_conflict' && user_profile.medications?.includes(rule.medication)) {
        addAlert = true;
      }
      // If no user profile is provided, we can assume all non-specific rules are relevant,
      // or we can choose to only trigger alerts based on a profile.
      // For this scaffold, let's assume general alerts can be triggered.
      // A simple 'allergy' rule without a profile is a general warning.
      else if (!user_profile || Object.keys(user_profile).length === 0) {
        if(rule.type === 'allergy') addAlert = true;
      }

      if (addAlert) {
        alerts.push({
          ingredient: ingredient,
          ...rule
        });

        // Update the highest severity
        if (severityOrder[rule.severity] > severityOrder[highestSeverity]) {
          highestSeverity = rule.severity;
        }
      }
    });
  });

  // Remove duplicate alerts based on the message
  const uniqueAlerts = Array.from(new Set(alerts.map(a => a.message)))
    .map(message => {
        return alerts.find(a => a.message === message)
    });

  return { alerts: uniqueAlerts, severity: highestSeverity };
};

module.exports = {
  check,
};